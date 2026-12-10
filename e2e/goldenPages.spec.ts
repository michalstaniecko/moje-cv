import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { _electron as electron, expect, test, type ElectronApplication, type Page } from '@playwright/test'

// „Złote strony” (docs/specs/inline-editing-redesign.md, Q24): wygląd dokumentu nie może się zmienić. Sample CV `en`
// w każdym szablonie – zrzut każdej strony w skali 100% oraz tekst i liczba stron eksportowanego PDF – porównane
// ze wzorcami zapisanymi z `main` przed przeprojektowaniem edytora. Wzorców nie aktualizujemy, żeby test przeszedł:
// różnica oznacza zmianę wyglądu dokumentu. Te same wzorce zrzutów obowiązują strony w Edit mode bez fokusu w polu.

let app: ElectronApplication
let window: Page
let outputDir: string

const packagedExecutable = process.env['MOJE_CV_APP']

// Jak w export.spec.ts: tymczasowy katalog danych, angielski i jasny wygląd, okno w tle.
async function launch() {
  const userDataDir = `--user-data-dir=${join(outputDir, 'user-data')}`
  const env = { ...process.env, MOJE_CV_APPEARANCE: 'light' } as Record<string, string>
  if (!process.env['MOJE_CV_E2E_HEADED']) env['MOJE_CV_E2E_HIDDEN'] = '1'
  env['MOJE_CV_UPDATE_URL'] = 'off'
  env['MOJE_CV_LANGUAGE'] = 'en'
  app = await electron.launch(
    packagedExecutable
      ? { executablePath: packagedExecutable, args: [userDataDir], env, colorScheme: null }
      : { args: ['.', userDataDir], env, colorScheme: null }
  )
  window = await app.firstWindow()
}

test.beforeEach(async () => {
  outputDir = await mkdtemp(join(tmpdir(), 'moje-cv-e2e-'))
  await launch()
})

test.afterEach(async () => {
  await app.close()
  await rm(outputDir, { recursive: true, force: true })
})

async function stubSaveDialog(filePath: string) {
  await app.evaluate(({ dialog }, filePath) => {
    dialog.showSaveDialog = (async () => ({ canceled: false, filePath })) as typeof dialog.showSaveDialog
  }, filePath)
}

// Zaznaczalny tekst każdej strony PDF (jak czytnik/ATS).
async function pdfPages(path: string): Promise<string[]> {
  const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs')
  const document = await getDocument({ data: new Uint8Array(await readFile(path)) }).promise
  const pages: string[] = []
  for (let number = 1; number <= document.numPages; number++) {
    const content = await (await document.getPage(number)).getTextContent()
    pages.push(content.items.map((item) => ('str' in item ? item.str : '')).join(''))
  }
  return pages
}

for (const template of ['Classic', 'Modern', 'Bold'] as const) {
  test(`golden pages: the Sample CV in the ${template} template looks exactly as before, on the pages and in the PDF`, async () => {
    const slug = template.toLowerCase()
    await window.getByRole('list', { name: 'CV list' }).getByRole('button', { name: 'Open' }).click()
    // Template wybierany w Inspektorze (panel „Dokument”); zrzuty stron i tak powstają w Preview mode.
    const preview = window.locator('.preview')
    const picker = window.getByRole('complementary', { name: 'Inspector' }).getByRole('radiogroup', { name: 'Template' })
    await picker.locator('label', { has: window.getByRole('radio', { name: template }) }).click()
    await expect(picker.getByRole('radio', { name: template })).toBeChecked()
    await expect(preview.locator(`.cv.cv-template-${slug}`)).toHaveCount(1)
    await expect(window.getByRole('status').filter({ hasText: 'Saving…' })).toHaveCount(0)

    // Strony w Preview mode – tak jak trafią do PDF.
    await window.getByRole('group', { name: 'Mode' }).getByRole('button', { name: 'Preview' }).click()
    await expect(preview.locator('.cv.cv-editing')).toHaveCount(0)

    // Skala 1:1, niezależna od szerokości panelu stron, i obszar okna, w którym cała strona mieści się w panelu stron
    // (bez przykrycia paskiem podglądu); okno w tle ma rozmiar zależny od ekranu, więc obszar jest emulowany.
    await window.setViewportSize({ width: 1600, height: 1500 })
    // Paski przewijania mają szerokość zależną od systemu (macOS: nakładkowe 0 px albo klasyczne 15 px, np. z myszą).
    // Klasyczny pasek zwęża panel stron, a strona A4 (793,69 px) wyśrodkowana w panelu zmienia położenie podpikselowe:
    // zrzut wychodzi o 1 px szerszy, a glify są inaczej wygładzone (#147). Pasek to chrom aplikacji, nie dokument –
    // wyłączamy go, żeby geometria stron nie zależała od ustawień systemu.
    await window.addStyleTag({ content: '::-webkit-scrollbar { width: 0; height: 0; }' })
    await preview.getByRole('button', { name: '100%' }).click()
    const pages = preview.locator('.cv-page')
    await expect(pages.first()).toBeVisible()
    // Wzorce zapisano z lewą krawędzią strony w x = n + 0,15625. Inne położenie podpikselowe zmienia piksele zrzutu bez
    // zmiany dokumentu – zgłaszamy je wprost, zamiast mylącej różnicy zrzutów.
    const expectBaselineSubpixelPosition = () =>
      expect
        .poll(() => pages.evaluateAll((elements) => elements.map((page) => page.getBoundingClientRect().x % 1)), {
          message: 'pages at the sub-pixel x position of the baselines'
        })
        .toEqual(Array(pageCount).fill(0.15625))
    const pageCount = await pages.count()
    await expectBaselineSubpixelPosition()
    for (let index = 0; index < pageCount; index++) {
      await pages.nth(index).evaluate((page) => page.scrollIntoView({ block: 'center' }))
      await expect(pages.nth(index)).toHaveScreenshot(`${slug}-page-${index + 1}.png`, { animations: 'disabled', caret: 'hide' })
    }
    const blocksOnPages = () =>
      pages.evaluateAll((elements) =>
        elements.map((page) => [...page.querySelectorAll('[data-block-id]')].map((block) => block.getAttribute('data-block-id')))
      )
    const previewBlocks = await blocksOnPages()

    // Edit mode w spoczynku (docs/specs/wysiwyg-editing.md, W3.3): tekst stron to Page fields, ale bez fokusu w polu
    // i z myszą poza stronami strony są piksel w piksel jak w Preview mode – te same wzorce, ten sam podział stron.
    await window.getByRole('group', { name: 'Mode' }).getByRole('button', { name: 'Edit', exact: true }).click()
    await expect(preview.locator('.cv.cv-editing')).toHaveCount(1)
    await expect(preview.locator('.cv-pages [data-field-key]').first()).toBeVisible()
    await window.mouse.move(1, 1)
    await expect(pages).toHaveCount(pageCount)
    await expect.poll(blocksOnPages).toEqual(previewBlocks)
    await expectBaselineSubpixelPosition()
    for (let index = 0; index < pageCount; index++) {
      await pages.nth(index).evaluate((page) => page.scrollIntoView({ block: 'center' }))
      await expect(pages.nth(index)).toHaveScreenshot(`${slug}-page-${index + 1}.png`, { animations: 'disabled', caret: 'hide' })
    }

    const pdfPath = join(outputDir, `${slug}.pdf`)
    await stubSaveDialog(pdfPath)
    await window.getByRole('button', { name: 'Export to PDF' }).click()
    await expect(window.getByText(`Saved PDF: ${slug}.pdf`)).toBeVisible()
    const pdf = await pdfPages(pdfPath)
    expect(pdf).toHaveLength(pageCount)
    expect(pdf.map((text, index) => `--- page ${index + 1} ---\n${text}`).join('\n') + '\n').toMatchSnapshot(`${slug}-pdf.txt`)
  })
}
