import { useState } from 'react'

export interface InlineOption { value: string; label: string }

export function InlineField({ label, value, options, onSave, pending, required, multiline, maxLength = 2000, number }: {
  label: string; value: string; options?: InlineOption[]; onSave: (value: string) => Promise<boolean>
  pending?: boolean; required?: boolean; multiline?: boolean; maxLength?: number; number?: boolean
}) {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState(value)
  const displayed = options?.find(item => item.value === value)?.label ?? value
  async function save(next: string) {
    if (await onSave(next)) setOpen(false)
  }
  return <div className="sh-inline-field">
    <button type="button" className="sh-inline-trigger" aria-label={label + ': ' + (displayed || 'Не указано')}
      aria-expanded={open} disabled={pending} onClick={() => { setDraft(value); setOpen(!open) }}>
      {displayed || 'Не указано'}
    </button>
    {open && (options ? <div className="sh-inline-options" role="group" aria-label={label}>
      {options.map(option => <button key={option.value} type="button" className="sh-btn sh-btn-secondary"
        disabled={pending} aria-pressed={option.value === value} onClick={() => void save(option.value)}>{option.label}</button>)}
    </div> : <form className="sh-inline-options" onSubmit={event => {
      event.preventDefault()
      const next = draft.trim()
      if (!required || next) void save(next)
    }}>
      {multiline ? <textarea autoFocus aria-label={label} className="sh-input" maxLength={maxLength} value={draft} onChange={event => setDraft(event.target.value)} />
        : <input autoFocus aria-label={label} className="sh-input" type={number ? 'number' : 'text'} min={number ? 1 : undefined}
          required={required} maxLength={maxLength} value={draft} onChange={event => setDraft(event.target.value)} />}
      <div className="sh-inline-actions">
        <button className="sh-btn sh-btn-primary" disabled={pending || (required && !draft.trim())}>Сохранить</button>
        <button type="button" className="sh-btn sh-btn-secondary" disabled={pending} onClick={() => setOpen(false)}>Отмена</button>
      </div>
    </form>)}
  </div>
}
