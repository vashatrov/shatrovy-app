import { href } from '../lib/router'

// Вкладки раздела как ссылки: у каждой свой адрес, работает «назад» и перезагрузка.
export function Tabs({ items, current, label }: {
  items: { key: string; label: string; path: string; badge?: number }[]
  current: string
  label: string
}) {
  return (
    <nav className="sh-tabs" aria-label={label}>
      {items.map((t) => (
        <a key={t.key} className="sh-tabs-item" href={href(t.path)} aria-current={t.key === current ? 'page' : undefined}>
          {t.label}
          {t.badge ? <span className="sh-badge" aria-label={`, ${t.badge}`}>{t.badge}</span> : null}
        </a>
      ))}
    </nav>
  )
}
