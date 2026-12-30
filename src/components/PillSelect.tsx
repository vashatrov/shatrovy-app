import { ChevronDown, type LucideIcon } from 'lucide-react'

/** Выбор-капсула LU: видна текущая настройка, по нажатию открывается системный список. */
export function PillSelect<T extends string>({ label, icon: Icon, value, options, onChange }: {
  label: string; icon: LucideIcon; value: T; options: readonly (readonly [T, string])[]; onChange: (value: T) => void
}) {
  return (
    <span className="sh-pill sh-pill-select">
      <Icon size={17} aria-hidden="true" />
      <span aria-hidden="true">{options.find(option => option[0] === value)?.[1]}</span>
      <ChevronDown size={15} strokeWidth={2.4} aria-hidden="true" />
      <select aria-label={label} value={value} onChange={event => onChange(event.target.value as T)}>
        {options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
      </select>
    </span>
  )
}
