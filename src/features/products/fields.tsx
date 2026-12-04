import { useId } from 'react'
import { CATEGORIES, UNITS } from './model'

export interface FormValue {
  name: string
  qty: string
  unit: string
  category: string
  note: string
}

export const emptyForm: FormValue = { name: '', qty: '', unit: '', category: '', note: '' }

const OTHER = '__other'

// Единица: список из №3 §8.1 плюс «другое» со своим вариантом.
export function UnitField({ value, onChange, labelledBy }: { value: string; onChange: (v: string) => void; labelledBy?: string }) {
  const id = useId()
  const isPreset = value === '' || (UNITS as readonly string[]).includes(value)
  return (
    <div className="sh-field sh-field-unit">
      <label className="sh-label" htmlFor={id}>Единица</label>
      <select
        id={id} className="sh-input sh-select" aria-describedby={labelledBy}
        value={isPreset ? value : OTHER}
        onChange={(e) => onChange(e.target.value === OTHER ? ' ' : e.target.value)}
      >
        <option value="">—</option>
        {UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
        <option value={OTHER}>другое</option>
      </select>
      {!isPreset && (
        <input
          className="sh-input" aria-label="Своя единица" placeholder="Например, банка"
          value={value.trimStart()} maxLength={30} onChange={(e) => onChange(e.target.value || ' ')}
        />
      )}
    </div>
  )
}

export function CategoryField({ value, onChange, extra }: { value: string; onChange: (v: string) => void; extra: string[] }) {
  const id = useId()
  const options = [...CATEGORIES, ...extra.filter((c) => !(CATEGORIES as readonly string[]).includes(c))]
  const isKnown = value === '' || options.includes(value)
  return (
    <div className="sh-field">
      <label className="sh-label" htmlFor={id}>Категория</label>
      <select
        id={id} className="sh-input sh-select"
        value={isKnown ? value : OTHER}
        onChange={(e) => onChange(e.target.value === OTHER ? ' ' : e.target.value)}
      >
        <option value="">Без категории</option>
        {options.map((c) => <option key={c} value={c}>{c}</option>)}
        <option value={OTHER}>Своя…</option>
      </select>
      {!isKnown && (
        <input
          className="sh-input" aria-label="Своя категория" placeholder="Название категории"
          value={value.trimStart()} maxLength={60} onChange={(e) => onChange(e.target.value || ' ')}
        />
      )}
    </div>
  )
}

export function QtyField({ value, onChange, error }: { value: string; onChange: (v: string) => void; error?: string | null }) {
  const id = useId()
  return (
    <div className="sh-field sh-field-qty">
      <label className="sh-label" htmlFor={id}>Количество</label>
      <input
        id={id} className="sh-input" inputMode="decimal" autoComplete="off" placeholder="—"
        value={value} onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
      />
    </div>
  )
}

export function ProductFields({ value, onChange, categories, qtyError, nameLabel = 'Название' }: {
  value: FormValue
  onChange: (v: FormValue) => void
  categories: string[]
  qtyError?: string | null
  nameLabel?: string
}) {
  const nameId = useId()
  const noteId = useId()
  const set = (patch: Partial<FormValue>) => onChange({ ...value, ...patch })
  return (
    <div className="sh-stack">
      <div className="sh-field">
        <label className="sh-label" htmlFor={nameId}>{nameLabel}</label>
        <input id={nameId} className="sh-input" value={value.name} maxLength={120} autoComplete="off" onChange={(e) => set({ name: e.target.value })} />
      </div>
      <div className="sh-qty-row">
        <QtyField value={value.qty} onChange={(qty) => set({ qty })} error={qtyError} />
        <UnitField value={value.unit} onChange={(unit) => set({ unit })} />
      </div>
      {qtyError && <p className="sh-error" role="alert">{qtyError}</p>}
      <CategoryField value={value.category} onChange={(category) => set({ category })} extra={categories} />
      <div className="sh-field">
        <label className="sh-label" htmlFor={noteId}>Примечание</label>
        <input id={noteId} className="sh-input" value={value.note} maxLength={500} placeholder="Например, без лактозы" onChange={(e) => set({ note: e.target.value })} />
      </div>
    </div>
  )
}
