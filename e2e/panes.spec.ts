import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { _electron as electron, expect, test, type ElectronApplication, type Page } from '@playwright/test'

let app: ElectronApplication
let window: Page
let outputDir: string

const packagedExecutable = process.env['MOJE_CV_APP']

// Jak w export.spec.ts: tymczasowy katalog danych (ten sam przy ponownym uruchomieniu), angielski i jasny wygląd.
async function launch() {
  const userDataDir = `--user-data-dir=${join(outputDir, 'user-data')}`
  const env = { MOJE_CV_APPEARANCE: 'light', ...process.env } as Record<string, string>
  // Okno w tle (bez fokusu i niewidoczne); `MOJE_CV_E2E_HEADED=1` pokazuje je normalnie do debugowania.
  if (!process.env['MOJE_CV_E2E_HEADED']) env['MOJE_CV_E2E_HIDDEN'] = '1'
  // Bez sprawdzania nowej wersji przy starcie: żaden test nie łączy się z GitHubem (ADR-0006).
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

// Otwiera pierwsze CV: strony i Inspector, bez paska bocznego (CV form usunięty, #135).
async function openFirstCv() {
  await window.getByRole('list', { name: 'CV list' }).getByRole('button', { name: 'Open' }).click()
  await expect(window.locator('.preview .cv-page').first()).toBeVisible()
}

async function setWindowWidth(width: number) {
  await app.evaluate(({ BrowserWindow }, width) => {
    const [browserWindow] = BrowserWindow.getAllWindows()
    const [, height] = browserWindow!.getSize()
    browserWindow!.setSize(width, height!)
  }, width)
}

const inspector = () => window.getByRole('complementary', { name: 'Inspector', exact: true })

test('the pages take the whole editor width next to the Inspector, in Edit mode and Preview mode alike', async () => {
  await setWindowWidth(1280)
  await openFirstCv()
  const preview = window.locator('.preview')
  for (const mode of ['Edit', 'Preview'] as const) {
    await window.getByRole('group', { name: 'Mode' }).getByRole('button', { name: mode, exact: true }).click()
    // Bez paska bocznego, szyny i separatora: strony od lewej krawędzi panelu edytora aż do Inspektora.
    await expect(window.locator('.editor-form, .editor-rail, .pane-separator')).toHaveCount(0)
    const panes = (await window.locator('.editor-panes').boundingBox())!
    await expect.poll(async () => (await preview.boundingBox())!.x, mode).toBeCloseTo(panes.x, 0)
    await expect
      .poll(async () => (await preview.boundingBox())!.width, mode)
      .toBeCloseTo(panes.width - (await inspector().boundingBox())!.width, 0)
  }
})

test('in fit mode the pages rescale with the window; a chosen zoom stays and only the view scrolls', async () => {
  await setWindowWidth(1280)
  await openFirstCv()
  const page = window.locator('.preview .cv-page').first()
  const pageWidth = async () => (await page.boundingBox())!.width
  const fitted = await pageWidth()

  await setWindowWidth(1100)
  await expect.poll(pageWidth).toBeLessThan(fitted - 50)
  await setWindowWidth(1280)
  await expect.poll(pageWidth).toBeCloseTo(fitted, 0)

  await window.locator('.preview').getByRole('button', { name: '100%' }).click()
  await expect.poll(pageWidth).toBeCloseTo(793.7, 0)
  await setWindowWidth(1100)
  await expect.poll(pageWidth).toBeCloseTo(793.7, 0)
})

test('the editor screen itself never scrolls: only the pages and the Inspector do, with their hidden helpers kept inside', async () => {
  await setWindowWidth(1280)
  await openFirstCv()
  await expect(window.locator('.preview .cv-page').first()).toBeVisible()
  // Ukryte elementy pozycjonowane absolutnie (komunikaty dla czytnika ekranu, kontener pomiaru stron) nie mogą
  // wystawać poza panele: inaczej ekran dostaje własny pasek przewijania i panele odjeżdżają spod paska narzędzi.
  await inspector().evaluate((panel) => (panel.scrollTop = panel.scrollHeight))
  await window.locator('.preview').evaluate((preview) => (preview.scrollTop = preview.scrollHeight))
  const screen = window.locator('.app-screen')
  await screen.evaluate((element) => (element.scrollTop = 10_000))
  expect(await screen.evaluate((element) => element.scrollTop)).toBe(0)
  expect(await screen.evaluate((element) => element.scrollHeight - element.clientHeight)).toBe(0)
})

test('at the minimum width of 960 px the toolbar stays on one line, the editor screen does not scroll and the pages and the Inspector scroll separately', async () => {
  await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0]!.setSize(960, 620))
  await window.getByRole('list', { name: 'CV list' }).getByRole('button', { name: 'Open' }).click()
  await expect(window.locator('.preview .cv-page').first()).toBeVisible()
  const inspector = window.getByRole('complementary', { name: 'Inspector', exact: true })
  await expect(inspector).toBeVisible()
  const preview = window.locator('.preview')
  const screen = window.locator('.app-screen')

  for (const mode of ['Edit', 'Preview'] as const) {
    await window.getByRole('group', { name: 'Mode' }).getByRole('button', { name: mode, exact: true }).click()
    // Pasek narzędzi w jednej linii: środki wszystkich jego elementów na tej samej wysokości.
    const middles = await window.locator('.editor-toolbar > *').evaluateAll((elements) =>
      elements
        .filter((element) => element.checkVisibility())
        .map((element) => {
          const box = element.getBoundingClientRect()
          return Math.round(box.top + box.height / 2)
        })
    )
    expect(new Set(middles).size, mode).toBe(1)
    // Inspector w całości w oknie, na prawo od stron, bez przewijania w poziomie.
    const inspectorBox = (await inspector.boundingBox())!
    const pagesBox = (await preview.boundingBox())!
    expect(inspectorBox.x + inspectorBox.width).toBeLessThanOrEqual(960)
    expect(inspectorBox.x).toBeGreaterThanOrEqual(pagesBox.x + pagesBox.width - 1)
    expect(await inspector.evaluate((element) => element.scrollWidth - element.clientWidth)).toBe(0)

    // Strony i Inspector przewijają się osobno; sam ekran edytora nigdy.
    await preview.evaluate((element) => (element.scrollTop = 0))
    await inspector.evaluate((element) => (element.scrollTop = element.scrollHeight))
    expect(await inspector.evaluate((element) => element.scrollTop), mode).toBeGreaterThan(0)
    expect(await preview.evaluate((element) => element.scrollTop)).toBe(0)
    await preview.evaluate((element) => (element.scrollTop = element.scrollHeight))
    expect(await preview.evaluate((element) => element.scrollTop)).toBeGreaterThan(0)
    await screen.evaluate((element) => (element.scrollTop = 10_000))
    expect(await screen.evaluate((element) => element.scrollTop)).toBe(0)
    expect(await screen.evaluate((element) => element.scrollHeight - element.clientHeight)).toBe(0)
    await inspector.evaluate((element) => (element.scrollTop = 0))
  }
})
