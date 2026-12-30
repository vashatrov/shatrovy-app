import { useMemo, useRef, useState, type FormEvent } from 'react'
import { Check, ChevronDown, ChevronRight, Download, Plus, Share } from 'lucide-react'
import { toAppError } from '../../lib/errors'
import { useToast } from '../../components/Toast'
import { Sheet } from '../../components/Sheet'
import { ProductFields, QtyField, UnitField, CategoryField, type FormValue } from './fields'
import * as api from './api'
import { downloadShoppingList, shareShoppingList, shoppingListFile } from './shoppingListFile'
import {
  cleanText, formatQty, groupByCategory, normName, parseQty, qtyToInput, whenLabel,
  type CatalogItem, type ShoppingItem,
} from './model'
import type { ProductsData } from './useProducts'
import type { useProductActions } from './useActions'

type Actions = ReturnType<typeof useProductActions>

export function ListTab({ data, actions, nameOf, categories }: {
  data: ProductsData
  actions: Actions
  nameOf: (id: string | null) => string
  categories: string[]
}) {
  const toast = useToast()
  const [editing, setEditing] = useState<ShoppingItem | null>(null)
  const groups = useMemo(() => groupByCategory(data.active, (x) => x.category_snapshot), [data.active])

  const [clearPreview, setClearPreview] = useState<ShoppingItem[] | null>(null)
  const [leaving, setLeaving] = useState<string[]>([])
  const clearing = useRef(false)
  const purchased = clearPreview ?? data.purchased

  async function clearPurchased() {
    if (clearing.current) return
    clearing.current = true
    setClearPreview(data.purchased)
    try {
      const result = await actions.clearPurchased(data.purchased)
      if (!result) return
      setLeaving(result.cleared)
      const animate = result.cleared.length > 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const animation = animate ? new Promise<void>((resolve) => window.setTimeout(resolve, 220)) : Promise.resolve()
      await Promise.all([animation, result.refreshed])
    } finally {
      setClearPreview(null)
      setLeaving([])
      clearing.current = false
    }
  }

  async function shareList() {
    try {
      await shareShoppingList(shoppingListFile(groups))
    } catch {
      toast({ tone: 'error', text: 'Не удалось поделиться списком. Файл можно скачать.' })
    }
  }

  return (
    <div className="sh-stack sh-shopping-layout">
      <QuickAdd data={data} actions={actions} categories={categories} onOpenExisting={setEditing} />
      <div className="sh-shopping-rows">
      {data.active.length === 0 && purchased.length === 0 ? (
        <div className="sh-empty">
          <h2 className="sh-card-title">Список покупок пуст</h2>
          <p className="sh-muted">Начните вводить название выше или добавьте продукт из каталога.</p>
        </div>
      ) : (<>
        <div className="sh-block-head sh-shopping-head">
          <h2 className="sh-block-label">{data.active.length ? `Купить · ${data.active.length}` : 'Всё куплено'}</h2>
          {data.active.length > 0 && <span className="sh-row sh-gap-0">
            <button type="button" className="sh-icon-btn" aria-label="Скачать список файлом" title="Скачать список файлом"
              onClick={() => downloadShoppingList(shoppingListFile(groups))}><Download size={20} aria-hidden="true" /></button>
            <button type="button" className="sh-icon-btn" aria-label="Поделиться списком" title="Поделиться списком"
              onClick={() => void shareList()}><Share size={20} aria-hidden="true" /></button>
          </span>}
        </div>
        {groups.map((g) => (
          <section key={g.category} className="sh-stack sh-gap-2" aria-label={g.category}>
            {groups.length > 1 || g.category !== 'Без категории' ? <h2 className="sh-group-title">{g.category}</h2> : null}
            <ul className="sh-list" role="list">
              {g.items.map((it) => (
                <ItemRow
                  key={it.id} item={it} pending={actions.pending.has(it.id)}
                  onBuy={() => void actions.purchase(it)} onOpen={() => setEditing(it)}
                />
              ))}
            </ul>
          </section>
        ))}
      </>)}
      {purchased.length > 0 && (
        <section className="sh-stack sh-gap-2" aria-label="Куплено">
          <div className="sh-block-head"><h2 className="sh-block-label">Куплено · {purchased.length}</h2></div>
          <ul className="sh-list" role="list">
            {purchased.map((item) => {
              const qty = formatQty(item.quantity, item.unit)
              return (
                <li key={item.id} className={leaving.includes(item.id) ? 'sh-purchased-row sh-purchased-leaving' : 'sh-purchased-row'}>
                  <div className="sh-item">
                    <span className="sh-purchased-check"><Check size={15} strokeWidth={3} aria-hidden="true" /></span>
                    <div className="sh-purchased-title">
                      <span className="sh-item-name">{item.name_snapshot}</span>
                      {qty && <span className="sh-item-qty">{qty}</span>}
                    </div>
                    <button type="button" className="sh-text-btn" disabled={clearPreview !== null || actions.pending.has(item.id)}
                      aria-label={`Вернуть: ${item.name_snapshot}`} onClick={() => void actions.returnPurchased(item)}>Вернуть</button>
                  </div>
                </li>
              )
            })}
          </ul>
          <button type="button" className="sh-text-btn" disabled={clearPreview !== null || purchased.some((item) => actions.pending.has(item.id))}
            onClick={() => void clearPurchased()}>Очистить купленное</button>
        </section>
      )}
      </div>
      {editing && (
        <EditItemSheet
          key={editing.id}
          item={editing}
          data={data} categories={categories} nameOf={nameOf} onClose={() => setEditing(null)}
        />
      )}
      {actions.dupDialog}
    </div>
  )
}

function ItemRow({ item, pending, onBuy, onOpen }: { item: ShoppingItem; pending: boolean; onBuy: () => void; onOpen: () => void }) {
  const qty = formatQty(item.quantity, item.unit)
  return (
    <li className={'sh-item' + (pending ? ' sh-item-pending' : '')}>
      <button
        className="sh-check" aria-label={`Отметить ${item.name_snapshot} купленным`}
        aria-pressed={pending} disabled={pending} onClick={onBuy}
      >
        <span className="sh-check-ring">{pending && <Check size={18} aria-hidden="true" />}</span>
      </button>
      <button className="sh-item-body" onClick={onOpen} aria-label={`Изменить ${item.name_snapshot}`}>
        <span className="sh-item-name">{item.name_snapshot}</span>
        {(qty || item.note) && <span className="sh-item-qty">{[qty, item.note].filter(Boolean).join(' · ')}</span>}
      </button>
      <ChevronRight className="sh-item-chevron" size={18} aria-hidden="true" />
    </li>
  )
}

function QuickAdd({ data, actions, categories, onOpenExisting }: {
  data: ProductsData
  actions: Actions
  categories: string[]
  onOpenExisting: (it: ShoppingItem) => void
}) {
  const [text, setText] = useState('')
  const [qty, setQty] = useState('')
  const [unit, setUnit] = useState('')
  const [category, setCategory] = useState('')
  const [note, setNote] = useState('')
  const [save, setSave] = useState(true)
  const [more, setMore] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const input = useRef<HTMLInputElement>(null)

  const q = normName(text)
  const liveCatalog = useMemo(() => data.catalog.filter((c) => !c.is_archived), [data.catalog])
  const exactCatalog = q ? liveCatalog.find((c) => normName(c.name) === q) : undefined
  const suggestions = useMemo(() => {
    if (!q) return []
    return liveCatalog
      .filter((c) => normName(c.name).includes(q))
      .sort((a, b) => Number(!normName(b.name).startsWith(q)) - Number(!normName(a.name).startsWith(q)) || a.name.localeCompare(b.name, 'ru'))
      .slice(0, 6)
  }, [q, liveCatalog])
  const similar = useMemo(() => {
    if (q.length < 3) return undefined
    return data.active.find((x) => {
      const n = normName(x.name_snapshot)
      return n !== q && (n.includes(q) || q.includes(n))
    })
  }, [q, data.active])

  const reset = () => {
    setText(''); setQty(''); setUnit(''); setCategory(''); setNote(''); setMore(false); setError(null); setSave(true)
    input.current?.focus()
  }

  const fromCatalog = async (c: CatalogItem) => {
    const p = parseQty(qty)
    if (!p.ok) { setError(p.error); return }
    setBusy(true)
    await actions.add({
      name: c.name, category: c.category,
      quantity: p.value ?? c.usual_quantity, unit: p.value != null ? cleanText(unit) : c.usual_unit,
      note: cleanText(note) ?? c.note, catalogId: c.id, saveToCatalog: false,
    }, reset)
    setBusy(false)
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    const name = cleanText(text)
    if (!name) { setError('Введите название продукта'); input.current?.focus(); return }
    if (exactCatalog) return fromCatalog(exactCatalog)
    const p = parseQty(qty)
    if (!p.ok) { setError(p.error); return }
    setBusy(true)
    await actions.add({
      name, category: cleanText(category), quantity: p.value, unit: cleanText(unit), note: cleanText(note),
      catalogId: null, saveToCatalog: save,
    }, reset)
    setBusy(false)
  }

  return (
    <form className="sh-quick" onSubmit={(e) => void submit(e)} aria-label="Добавить продукт">
      <div className="sh-quick-row">
        <input
          ref={input} className="sh-input sh-quick-input" placeholder="Что купить?" aria-label="Название продукта"
          value={text} onChange={(e) => { setText(e.target.value); setError(null) }}
          autoComplete="off" autoCorrect="off" enterKeyHint="done" maxLength={120}
        />
        <button className="sh-btn sh-btn-primary sh-quick-add" type="submit" disabled={busy} aria-label="Добавить">
          <Plus size={20} strokeWidth={2.4} aria-hidden="true" />
        </button>
      </div>

      {suggestions.length > 0 && (
        <ul className="sh-suggest" role="list" aria-label="Совпадения в каталоге">
          {suggestions.map((c) => (
            <li key={c.id}>
              <button type="button" className="sh-chip" disabled={busy} onClick={() => void fromCatalog(c)} aria-label={`Добавить ${c.name} из каталога`}>
                <span>{c.name}</span>
                {formatQty(c.usual_quantity, c.usual_unit) && <span className="sh-muted">{formatQty(c.usual_quantity, c.usual_unit)}</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
      {q && suggestions.length === 0 && (
        <p className="sh-muted sh-small">Не найдено в каталоге — добавим как новый продукт.</p>
      )}
      {similar && (
        <p className="sh-note" role="status">
          Похожее уже в списке:{' '}
          <button type="button" className="sh-link" onClick={() => onOpenExisting(similar)}>
            {similar.name_snapshot}{similar.quantity != null ? `, ${formatQty(similar.quantity, similar.unit)}` : ''}
          </button>
        </p>
      )}

      {q && (
        <div className="sh-stack sh-gap-3">
          <div className="sh-qty-row">
            <QtyField value={qty} onChange={(v) => { setQty(v); setError(null) }} error={error} />
            <UnitField value={unit} onChange={setUnit} />
          </div>
          {!exactCatalog && (
            <label className="sh-switch">
              <input type="checkbox" checked={save} onChange={(e) => setSave(e.target.checked)} />
              <span className="sh-switch-track" aria-hidden="true" />
              <span>Сохранить в каталоге</span>
            </label>
          )}
          {!exactCatalog && (
            <button type="button" className="sh-btn sh-btn-quiet sh-more" aria-expanded={more} onClick={() => setMore((m) => !m)}>
              Категория и примечание <ChevronDown size={18} aria-hidden="true" className={more ? 'sh-rot' : ''} />
            </button>
          )}
          {more && !exactCatalog && (
            <div className="sh-stack sh-gap-3">
              <CategoryField value={category} onChange={setCategory} extra={categories} />
              <input className="sh-input" aria-label="Примечание" placeholder="Примечание" value={note} maxLength={500} onChange={(e) => setNote(e.target.value)} />
            </div>
          )}
        </div>
      )}
      {error && <p className="sh-error" role="alert">{error}</p>}
    </form>
  )
}

function EditItemSheet({ item, data, categories, nameOf, onClose }: {
  item: ShoppingItem
  data: ProductsData
  categories: string[]
  nameOf: (id: string | null) => string
  onClose: () => void
}) {
  const toast = useToast()
  const [form, setForm] = useState<FormValue>({
    name: item.name_snapshot, qty: qtyToInput(item.quantity), unit: item.unit ?? '',
    category: item.category_snapshot ?? '', note: item.note ?? '',
  })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [conflict, setConflict] = useState(false)
  const [qtyError, setQtyError] = useState<string | null>(null)

  const save = async () => {
    setError(null); setQtyError(null)
    const name = cleanText(form.name)
    if (!name) { setError('Введите название'); return }
    const p = parseQty(form.qty)
    if (!p.ok) { setQtyError(p.error); return }
    setBusy(true)
    try {
      const row = await api.updateItem({
        id: item.id, version: item.version, name, category: cleanText(form.category),
        quantity: p.value, unit: cleanText(form.unit), note: cleanText(form.note),
      })
      data.setActive((prev) => prev.map((x) => (x.id === row.id ? row : x)))
      onClose()
    } catch (e) {
      const err = toAppError(e)
      if (err.kind === 'conflict') setConflict(true)
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const remove = async () => {
    setBusy(true)
    try {
      await api.removeItem(item.id)
      data.setActive((prev) => prev.filter((x) => x.id !== item.id))
      toast({ text: `Убрано из списка: ${item.name_snapshot}` })
      onClose()
    } catch (e) {
      setError(toAppError(e).message)
      setBusy(false)
    }
  }

  const refresh = async () => {
    await data.reload()
    onClose()
  }

  return (
    <Sheet
      title="Покупка" onClose={onClose}
      footer={
        <div className="sh-stack sh-gap-2">
          {conflict ? (
            <button className="sh-btn sh-btn-primary sh-full" onClick={() => void refresh()}>Показать актуальную версию</button>
          ) : (
            <button className="sh-btn sh-btn-primary sh-full" disabled={busy} onClick={() => void save()}>Сохранить</button>
          )}
          <button className="sh-btn sh-btn-secondary sh-full" disabled={busy} onClick={() => void remove()}>Убрать из списка</button>
        </div>
      }
    >
      <ProductFields value={form} onChange={setForm} categories={categories} qtyError={qtyError} />
      {error && <p className="sh-error" role="alert">{error}</p>}
      <p className="sh-muted sh-small">Добавлено: {nameOf(item.added_by)}, {whenLabel(item.added_at)}. «Убрать» не попадает в историю.</p>
    </Sheet>
  )
}
