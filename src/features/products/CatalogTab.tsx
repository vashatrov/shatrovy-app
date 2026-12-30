import { useMemo, useState } from 'react'
import { Plus, Search } from 'lucide-react'
import { newId } from '../../lib/ids'
import { toAppError } from '../../lib/errors'
import { useToast } from '../../components/Toast'
import { Sheet } from '../../components/Sheet'
import { ProductFields, emptyForm, type FormValue } from './fields'
import * as api from './api'
import { cleanText, formatQty, groupByCategory, normName, parseQty, qtyToInput, type CatalogItem } from './model'
import type { ProductsData } from './useProducts'
import type { useProductActions } from './useActions'

type Actions = ReturnType<typeof useProductActions>

export function CatalogTab({ data, actions, categories, householdId }: {
  data: ProductsData
  actions: Actions
  categories: string[]
  householdId: string
}) {
  const [search, setSearch] = useState('')
  const [archived, setArchived] = useState(false)
  const [editing, setEditing] = useState<CatalogItem | 'new' | null>(null)
  const q = normName(search)

  const items = useMemo(
    () => data.catalog
      .filter((c) => c.is_archived === archived)
      .filter((c) => !q || normName(c.name).includes(q) || normName(c.category ?? '').includes(q) || normName(c.note ?? '').includes(q)),
    [data.catalog, archived, q],
  )
  const groups = useMemo(() => groupByCategory(items, (c) => c.category), [items])
  const inList = useMemo(() => new Set(data.active.map((x) => normName(x.name_snapshot))), [data.active])

  return (
    <div className="sh-stack">
      <div className="sh-toolbar">
        <div className="sh-search">
          <Search size={18} aria-hidden="true" />
          <input className="sh-input" type="search" placeholder="Найти в каталоге" aria-label="Поиск в каталоге" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <button className="sh-icon-btn sh-round-add" aria-label="Новый продукт" title="Новый продукт" onClick={() => setEditing('new')}><Plus size={22} aria-hidden="true" /></button>
      </div>
      <div className="sh-segment sh-segment-2" role="radiogroup" aria-label="Показать">
        {[{ v: false, l: 'Активные' }, { v: true, l: 'В архиве' }].map((o) => (
          <label key={o.l} className="sh-segment-item" data-checked={archived === o.v || undefined}>
            <input type="radio" name="sh-cat-archived" checked={archived === o.v} onChange={() => setArchived(o.v)} />
            {o.l}
          </label>
        ))}
      </div>

      {items.length === 0 ? (
        <div className="sh-empty">
          {q ? (
            <>
              <h2 className="sh-card-title">Нет совпадений</h2>
              <p className="sh-muted">Не найдено в каталоге — можно добавить как новый продукт.</p>
            </>
          ) : archived ? (
            <>
              <h2 className="sh-card-title">Архив пуст</h2>
              <p className="sh-muted">Сюда попадают продукты, которые убрали из каталога. История покупок при этом сохраняется.</p>
            </>
          ) : (
            <>
              <h2 className="sh-card-title">Каталог пуст</h2>
              <p className="sh-muted">Добавьте то, что покупаете регулярно.</p>
            </>
          )}
        </div>
      ) : (
        groups.map((g) => (
          <section key={g.category} className="sh-stack sh-gap-2" aria-label={g.category}>
            <h2 className="sh-group-title">{g.category}</h2>
            <ul className="sh-list" role="list">
              {g.items.map((c) => (
                <li key={c.id} className="sh-item">
                  <button className="sh-item-body" onClick={() => setEditing(c)} aria-label={`Изменить ${c.name} в каталоге`}>
                    <span className="sh-item-line">
                      <span className="sh-item-name">{c.name}</span>
                      {formatQty(c.usual_quantity, c.usual_unit) && <span className="sh-item-qty">{formatQty(c.usual_quantity, c.usual_unit)}</span>}
                    </span>
                    {(c.note || inList.has(normName(c.name))) && (
                      <span className="sh-muted sh-small">{[inList.has(normName(c.name)) ? 'уже в списке' : '', c.note ?? ''].filter(Boolean).join(' · ')}</span>
                    )}
                  </button>
                  {!c.is_archived && (
                    <button
                      className="sh-icon-btn sh-add-btn" aria-label={`Добавить ${c.name} в список`}
                      onClick={() => void actions.add({
                        name: c.name, category: c.category, quantity: c.usual_quantity, unit: c.usual_unit,
                        note: c.note, catalogId: c.id, saveToCatalog: false,
                      })}
                    >
                      <Plus size={22} aria-hidden="true" />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
      {editing && (
        <CatalogSheet
          item={editing === 'new' ? null : editing} data={data} categories={categories}
          householdId={householdId} onClose={() => setEditing(null)}
        />
      )}
      {actions.dupDialog}
    </div>
  )
}

function CatalogSheet({ item, data, categories, householdId, onClose }: {
  item: CatalogItem | null
  data: ProductsData
  categories: string[]
  householdId: string
  onClose: () => void
}) {
  const toast = useToast()
  const [id] = useState(() => item?.id ?? newId())
  const [form, setForm] = useState<FormValue>(item ? {
    name: item.name, qty: qtyToInput(item.usual_quantity), unit: item.usual_unit ?? '',
    category: item.category ?? '', note: item.note ?? '',
  } : emptyForm)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [qtyError, setQtyError] = useState<string | null>(null)
  const [conflict, setConflict] = useState(false)

  const twin = cleanText(form.name) && data.catalog.find(
    (c) => c.id !== id && !c.is_archived && normName(c.name) === normName(form.name),
  )

  const save = async () => {
    setError(null); setQtyError(null)
    const name = cleanText(form.name)
    if (!name) { setError('Введите название'); return }
    const p = parseQty(form.qty)
    if (!p.ok) { setQtyError(p.error); return }
    setBusy(true)
    try {
      const row = await api.saveCatalog({
        id, householdId, name, category: cleanText(form.category), quantity: p.value,
        unit: cleanText(form.unit), note: cleanText(form.note), version: item ? item.version : null,
      })
      data.setCatalog((prev) => (prev.some((x) => x.id === row.id) ? prev.map((x) => (x.id === row.id ? row : x)) : [...prev, row]))
      toast({ text: item ? 'Сохранено' : `В каталоге: ${row.name}` })
      onClose()
    } catch (e) {
      const err = toAppError(e)
      if (err.kind === 'conflict') setConflict(true)
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const archive = async (on: boolean) => {
    if (!item) return
    setBusy(true)
    try {
      const row = await api.setCatalogArchived(item.id, on)
      data.setCatalog((prev) => prev.map((x) => (x.id === row.id ? row : x)))
      toast({ text: on ? `${row.name}: в архиве. История покупок сохранена.` : `${row.name}: снова в каталоге` })
      onClose()
    } catch (e) {
      setError(toAppError(e).message)
      setBusy(false)
    }
  }

  return (
    <Sheet
      title={item ? 'Продукт в каталоге' : 'Новый продукт'} onClose={onClose}
      footer={
        <div className="sh-stack sh-gap-2">
          {conflict ? (
            <button className="sh-btn sh-btn-primary sh-full" onClick={() => { void data.reload(); onClose() }}>Показать актуальную версию</button>
          ) : (
            <button className="sh-btn sh-btn-primary sh-full" disabled={busy} onClick={() => void save()}>Сохранить</button>
          )}
          {item && (
            <button className="sh-btn sh-btn-secondary sh-full" disabled={busy} onClick={() => void archive(!item.is_archived)}>
              {item.is_archived ? 'Вернуть в каталог' : 'Убрать в архив'}
            </button>
          )}
        </div>
      }
    >
      <ProductFields value={form} onChange={setForm} categories={categories} qtyError={qtyError} />
      <p className="sh-muted sh-small">Количество и единица подставятся при добавлении в список, их можно поменять для конкретной покупки.</p>
      {twin && <p className="sh-note" role="status">В каталоге уже есть «{twin.name}». Если это тот же продукт, лучше не создавать второй.</p>}
      {error && <p className="sh-error" role="alert">{error}</p>}
    </Sheet>
  )
}
