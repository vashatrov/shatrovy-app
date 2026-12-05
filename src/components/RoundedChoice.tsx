import { useId, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { InlineOption } from './InlineField'

export function RoundedChoice({ label, name, options, initial = '' }: {
  label: string; name: string; options: InlineOption[]; initial?: string
}) {
  const id = useId()
  const details = useRef<HTMLDetailsElement>(null)
  const summary = useRef<HTMLElement>(null)
  const [value,setValue] = useState(initial)
  const selected = options.find(option => option.value === value)
  function close() {
    if (details.current) details.current.open = false
    summary.current?.focus()
  }
  return <div className="sh-field">
    <span id={id} className="sh-label">{label}</span>
    <input type="hidden" name={name} value={value} />
    <details className="sh-rounded-choice" ref={details} onKeyDown={event => {
      if (event.key === 'Escape' && details.current?.open) {
        event.preventDefault()
        event.stopPropagation()
        close()
      }
    }}>
      <summary ref={summary} className="sh-input" aria-label={label + ': ' + (selected?.label ?? 'Выбрать')}>
        {selected?.label ?? 'Выбрать'}<ChevronDown size={17} aria-hidden="true" />
      </summary>
      <div className="sh-inline-options" role="group" aria-labelledby={id}>
        {options.map(option => <button key={option.value} type="button" className="sh-btn sh-btn-secondary"
          aria-pressed={option.value === value} onClick={() => { setValue(option.value); close() }}>{option.label}</button>)}
      </div>
    </details>
  </div>
}
