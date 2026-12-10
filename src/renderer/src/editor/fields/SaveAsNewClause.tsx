import { useState, type FormEvent } from 'react'
import { useDictionary } from '../../i18n'

// „Zapisz jako nową klauzulę”: pyta o nazwę w miejscu przycisku, żeby nie przerywać edycji CV oknem dialogowym –
// w pasku klauzuli na stronie (canvas/ConsentToolbar.tsx) i w panelu klauzuli w Inspektorze. Escape w polu nazwy anuluje tylko nazwę (nie
// zamyka paska, w którym stoi pole).
export function SaveAsNewClause({ text, onSave }: { text: string; onSave: (name: string) => Promise<void> }) {
  const [name, setName] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)
  const { common, editor } = useDictionary()
  const t = editor.consent
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (!name?.trim()) return
    try {
      await onSave(name.trim())
      setName(null)
      setFailed(false)
    } catch {
      setFailed(true)
    }
  }

  if (name === null) {
    return (
      <button type="button" disabled={!text.trim()} onClick={() => setName('')}>
        {t.saveAsNew}
      </button>
    )
  }
  return (
    <form className="form-row" onSubmit={submit}>
      <input
        aria-label={t.newName}
        placeholder={t.newNamePlaceholder}
        value={name}
        autoFocus
        onChange={(event) => setName(event.target.value)}
        onKeyDown={(event) => {
          if (event.key !== 'Escape') return
          event.stopPropagation()
          setName(null)
        }}
      />
      <button type="submit" className="button-primary" disabled={!name.trim()}>
        {common.save}
      </button>
      <button type="button" onClick={() => setName(null)}>
        {common.cancel}
      </button>
      {failed && (
        <span className="toolbar-status--error" role="alert">
          {t.saveFailed}
        </span>
      )}
    </form>
  )
}
