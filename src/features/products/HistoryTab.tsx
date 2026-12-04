import { useEffect, useMemo, useState } from 'react'
import { RotateCcw, Search } from 'lucide-react'
import * as api from './api'
import { dayLabel, formatQty, timeLabel, type PurchaseEvent } from './model'
import type { ProductsData } from './useProducts'
import type { useProductActions } from './useActions'

type Actions = ReturnType<typeof useProductActions>
type Period = '7' | '30' | 'all'

const PERIODS: { v: Period; l: string }[] = [
  { v: '7', l: '7 дней' }, { v: '30', l: '30 дней' }, { v: 'all', l: 'Всё время' },
]

export function HistoryTab({ data, actions, householdId, nameOf }: {
  data: ProductsData
  actions: Actions
  householdId: string
  nameOf: (id: string | null) => string
}) {
  const [search, setSearch] = useState('')
  const [debounced, setDebounced] = useState('')
  const [period, setPeriod] = useState<Period>('30')
  const [limit, setLimit] = useState(api.HISTORY_PAGE)
  const [rows, setRows] = useState<PurchaseEvent[] | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setDebounced(search.trim()), 300)
    return () => clearTimeout(t)
  }, [search])

  useEffect(() => {
    let alive = true
    const since = period === 'all' ? undefined : new Date(Date.now() - Number(period) * 86400000).toISOString()
    api.loadHistory(householdId, { since, search: debounced || undefined, limit })
      .then((r) => { if (alive) { setRows(r); setFailed(false) } })
      .catch(() => { if (alive) setFailed(true) })
    return () => { alive = false }
  }, [householdId, debounced, period, limit, data.tick])

  const days = useMemo(() => {
    const map = new Map<string, PurchaseEvent[]>()
    for (const r of rows ?? []) {
      const k = dayLabel(r.purchased_at)
      if (!map.has(k)) map.set(k, [])
      map.get(k)!.push(r)
    }
    return [...map.entries()]
  }, [rows])

  return (
    <div className="sh-stack">
      <div className="sh-search">
        <Search size={18} aria-hidden="true" />
        <input className="sh-input" type="search" placeholder="Найти покупку" aria-label="Поиск в истории" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <div className="sh-segment" role="radiogroup" aria-label="Период">
        {PERIODS.map((p) => (
          <label key={p.v} className="sh-segment-item" data-checked={period === p.v || undefined}>
            <input type="radio" name="sh-hist-period" checked={period === p.v} onChange={() => { setPeriod(p.v); setLimit(api.HISTORY_PAGE) }} />
            {p.l}
          </label>
        ))}
      </div>

      {failed && <p className="sh-error" role="alert">Не удалось загрузить историю. Проверьте интернет и VPN.</p>}
      {rows === null && !failed && <div className="sh-spinner sh-spinner-inline" role="status" aria-label="Загрузка" />}
      {rows && rows.length === 0 && (
        <div className="sh-empty">
          {debounced ? (
            <><h2 className="sh-card-title">Нет совпадений</h2><p className="sh-muted">Попробуйте другое название или период.</p></>
          ) : (
            <><h2 className="sh-card-title">Пока пусто</h2><p className="sh-muted">Покупки появятся здесь после отметки «Куплено».</p></>
          )}
        </div>
      )}
      {days.map(([day, list]) => (
        <section key={day} className="sh-stack sh-gap-2" aria-label={day}>
          <h2 className="sh-group-title">{day}</h2>
          <ul className="sh-list" role="list">
            {list.map((r) => (
              <li key={r.id} className="sh-item">
                <div className="sh-item-body sh-item-static">
                  <span className="sh-item-line">
                    <span className="sh-item-name">{r.name_snapshot}</span>
                    {formatQty(r.quantity, r.unit) && <span className="sh-item-qty">{formatQty(r.quantity, r.unit)}</span>}
                  </span>
                  <span className="sh-muted sh-small">Купил(а) {nameOf(r.purchased_by)}, {timeLabel(r.purchased_at)}</span>
                </div>
                <button
                  className="sh-icon-btn sh-add-btn" aria-label={`Добавить ${r.name_snapshot} в список снова`}
                  onClick={() => void actions.add({
                    name: r.name_snapshot, category: r.category_snapshot, quantity: r.quantity, unit: r.unit,
                    note: r.note_snapshot, catalogId: r.catalog_product_id, saveToCatalog: false,
                  })}
                >
                  <RotateCcw size={20} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {rows && rows.length >= limit && (
        <button className="sh-btn sh-btn-secondary" onClick={() => setLimit((l) => l + api.HISTORY_PAGE)}>Показать ещё</button>
      )}
      {actions.dupDialog}
    </div>
  )
}
