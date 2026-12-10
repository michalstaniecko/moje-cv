import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useStore } from 'zustand'
import type { CvDocument } from '../domain/schema'
import { useDictionary } from '../i18n'
import type { CvEditor } from './cvEditor'

type Change = (document: CvDocument) => CvDocument

// Dokąd wraca fokus po „Cofnij”: `restore` stawia go przy przywróconej pozycji (np. kursor w przywróconym wpisie na
// stronie).
export type RemovalFocus = {
  restore: () => void
}

// Usunięcie ze stron albo z Inspektora (kontakt, zdjęcie, stanowisko, punkt, wykształcenie, element listy) –
// z komunikatem „Usunięto. Cofnij”.
export type RemoveWithUndo = (change: Change, focus: RemovalFocus) => void

type Removal = { key: number; document: CvDocument; focus: RemovalFocus }

const REMOVAL_MESSAGE_MS = 8000

// Ostatnie usunięcie w edytorze. Komunikat dotyczy tylko dokumentu zaraz po usunięciu: każda kolejna zmiana (także
// Cofnij/Ponów z klawiatury lub menu) go chowa, więc „Cofnij” w komunikacie cofa zawsze dokładnie to usunięcie.
export function useRemovalUndo(editor: CvEditor) {
  const document = useStore(editor.store, (state) => state.document)
  const [removal, setRemoval] = useState<Removal | null>(null)
  const nextKey = useRef(0)
  const focusAfterUndo = useRef<RemovalFocus | null>(null)

  const remove = useCallback<RemoveWithUndo>(
    (change, focus) => {
      editor.edit(change)
      setRemoval({ key: nextKey.current++, document: editor.store.getState().document, focus })
    },
    [editor]
  )

  useEffect(() => {
    if (removal && removal.document !== document) setRemoval(null)
  }, [removal, document])

  // Po przywróceniu pozycji (już w DOM) fokus wraca w jej okolice.
  useEffect(() => {
    if (!focusAfterUndo.current) return
    focusAfterUndo.current.restore()
    focusAfterUndo.current = null
  }, [document])

  const undo = useCallback(() => {
    if (!removal) return
    focusAfterUndo.current = removal.focus
    setRemoval(null)
    editor.undo()
  }, [editor, removal])

  const dismiss = useCallback(() => setRemoval(null), [])

  return { removal, remove, undo, dismiss }
}

// „Usunięto. Cofnij” – pływający komunikat w lewym dolnym rogu panelu stron, wspólny dla stron i Inspektora. Kontener `role="status"` jest stale w DOM, a treść pojawia się po
// usunięciu, żeby czytnik ekranu ją ogłosił. Fokus nie jest przenoszony; „Cofnij” jest osiągalne Tabem.
export function RemovalMessage({
  removal,
  onUndo,
  onExpire
}: {
  removal: Removal | null
  onUndo: () => void
  onExpire: () => void
}) {
  // Komunikat jest w warstwie górnej (`popover`), żeby otwarty Field popover (też w warstwie górnej) nie zasłonił
  // „Cofnij”; każde nowe usunięcie stawia go na jego wierzchu. Położenie – od kotwicy w rogu panelu stron (CSS anchor positioning).
  const element = useRef<HTMLDivElement>(null)
  const key = removal?.key
  useLayoutEffect(() => {
    const message = element.current
    if (!message) return
    if (message.matches(':popover-open')) message.hidePopover()
    message.showPopover()
  }, [key])
  return (
    <>
      <div className="removal-message-anchor" />
      <div ref={element} popover="manual" className="removal-message" role="status">
        {removal && <RemovalMessageContent key={removal.key} onUndo={onUndo} onExpire={onExpire} />}
      </div>
    </>
  )
}

// Komunikat znika sam po 8 s, ale nie wtedy, gdy jest nad nim kursor albo fokus (WCAG 2.2.1) – wtedy liczy od nowa
// po odejściu. Nowe usunięcie (nowy `key`) zaczyna odliczanie od początku.
function RemovalMessageContent({ onUndo, onExpire }: { onUndo: () => void; onExpire: () => void }) {
  const t = useDictionary().editor
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)

  useEffect(() => {
    if (hovered || focused) return
    const timer = setTimeout(onExpire, REMOVAL_MESSAGE_MS)
    return () => clearTimeout(timer)
  }, [hovered, focused, onExpire])

  return (
    <div
      className="removal-message-content"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
      }}
    >
      <span>{t.removed}</span>
      <button type="button" onClick={onUndo}>
        {t.undoRemoval}
      </button>
    </div>
  )
}
