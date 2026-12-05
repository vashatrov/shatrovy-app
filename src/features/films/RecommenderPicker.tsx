import { useRef, useState } from 'react'

const collator = new Intl.Collator('ru', { sensitivity: 'base' })

function readPeople(key: string): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
    return Array.isArray(saved) ? saved.filter((name): name is string => typeof name === 'string') : []
  } catch {
    return []
  }
}

export function RecommenderPicker({ householdId, known, value, disabled, onChange }: {
  householdId: string; known: string[]; value: string; disabled: boolean; onChange: (value: string) => void
}) {
  const key = 'sh-film-recommenders:' + householdId
  const [people, setPeople] = useState(() => readPeople(key))
  const [name, setName] = useState('')
  const [notice, setNotice] = useState('')
  const editor = useRef<HTMLDetailsElement>(null)
  const select = useRef<HTMLSelectElement>(null)
  const options = [...new Set([value, ...known, ...people].filter(Boolean))].sort(collator.compare)

  function createPerson() {
    const trimmed = name.trim().replace(/\s+/g, ' ')
    if (!trimmed || disabled) return
    const person = options.find(option => collator.compare(option, trimmed) === 0) ?? trimmed
    const updated = [...new Set([...people, ...readPeople(key), person])]
    setPeople(updated)
    try {
      localStorage.setItem(key, JSON.stringify(updated))
      setNotice('')
    } catch {
      setNotice('Карточка сохранится в общем списке после сохранения фильма.')
    }
    setName('')
    if (editor.current) editor.current.open = false
    onChange(person)
    select.current?.focus()
  }

  return <div className="sh-recommender">
    <select ref={select} className="sh-input" aria-label="Кто посоветовал" value={value} disabled={disabled}
      onChange={event => onChange(event.target.value)}>
      <option value="">Без рекомендации</option>
      {options.map(person => <option key={person}>{person}</option>)}
    </select>
    {value && <div className="sh-recommender-card">{value}</div>}
    {!disabled && <details ref={editor}>
      <summary>Создать карточку человека</summary>
      <label className="sh-field">Имя или обращение
        <input className="sh-input" maxLength={120} placeholder="Например, Папа" value={name}
          onChange={event => setName(event.target.value)} onKeyDown={event => {
            if (event.key === 'Enter') { event.preventDefault(); createPerson() }
          }} />
      </label>
      <button type="button" className="sh-btn sh-btn-secondary" disabled={!name.trim()} onClick={createPerson}>Создать и выбрать</button>
    </details>}
    {notice && <span role="status">{notice}</span>}
  </div>
}
