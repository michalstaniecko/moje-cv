import { randomUUID } from 'node:crypto'
import { dialog, ipcMain, type BrowserWindow, type WebContents } from 'electron'
import type { Dictionary } from '../shared/i18n/en'
import { requireBoolean, requireString } from './ipcArgs'
import { isEditorActive } from './screens'

// Najdłuższe czekanie na odpowiedź renderera; brak odpowiedzi to nieudany zapis.
const FLUSH_TIMEOUT_MS = 10_000

// Prośby o zapis czekające na odpowiedź renderera (według identyfikatora prośby).
const flushRequests = new Map<string, { contents: WebContents; resolve: (saved: boolean) => void }>()

let registered = false
function registerOnce() {
  if (registered) return
  registered = true
  ipcMain.on('editor:flush-result', (event, requestId: unknown, saved: unknown) => {
    const id = requireString(requestId)
    const request = flushRequests.get(id)
    if (!request || request.contents !== event.sender) return
    flushRequests.delete(id)
    request.resolve(requireBoolean(saved))
  })
}

// Zamknięcie okna (Cmd+W, czerwony przycisk, Quit) z otwartym edytorem CV najpierw czeka, aż renderer zapisze
// oczekujące zmiany (także zakolejkowane za trwającym zapisem). Gdy zapis się nie uda, pyta natywnym oknem, czy
// zakończyć mimo to. Z biblioteki CV i po awarii renderera okno zamyka się od razu. Zamknięcie okna kończy aplikację
// (`index.ts`, #144), więc ponowne zamknięcie okna ponawia też Quit, który Electron anuluje, gdy okno wstrzyma
// zamknięcie.
export function guardUnsavedChanges(window: BrowserWindow, dictionary: () => Dictionary): void {
  registerOnce()
  const contents = window.webContents
  let confirmed = false
  let settling = false

  const settle = async () => {
    settling = true
    try {
      const saved = await requestFlush(contents)
      if (window.isDestroyed()) return
      if (!saved && !(await askToDiscard(window, dictionary()))) return
      confirmed = true
      window.close()
    } finally {
      settling = false
    }
  }

  window.on('close', (event) => {
    if (confirmed || contents.isDestroyed() || contents.isCrashed() || !isEditorActive(contents)) return
    event.preventDefault()
    if (!settling) void settle()
  })
}

function requestFlush(contents: WebContents): Promise<boolean> {
  const requestId = randomUUID()
  return new Promise<boolean>((resolve) => {
    const finish = (saved: boolean) => {
      clearTimeout(timer)
      contents.off('destroyed', onDestroyed)
      flushRequests.delete(requestId)
      resolve(saved)
    }
    const onDestroyed = () => finish(false)
    const timer = setTimeout(() => finish(false), FLUSH_TIMEOUT_MS)
    contents.once('destroyed', onDestroyed)
    flushRequests.set(requestId, { contents, resolve: finish })
    contents.send('editor:flush-request', requestId)
  })
}

// Czy zakończyć mimo nieudanego zapisu. Domyślny i Escape: „Wróć do edytora”.
async function askToDiscard(window: BrowserWindow, { appName, dialogs }: Dictionary): Promise<boolean> {
  const texts = dialogs.unsavedChanges
  const { response } = await dialog.showMessageBox(window, {
    type: 'warning',
    message: texts.message,
    detail: texts.quitDetail(appName),
    buttons: [texts.quitAnyway, texts.backToEditor],
    defaultId: 1,
    cancelId: 1
  })
  return response === 0
}
