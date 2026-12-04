// Доменные типы, единицы, категории и форматирование «Продуктов» (№1 §7.1, №3 §8.1, решения P3, P5).

export interface CatalogItem {
  id: string
  household_id: string
  name: string
  category: string | null
  usual_quantity: number | null
  usual_unit: string | null
  note: string | null
  is_archived: boolean
  created_by: string
  updated_by: string
  created_at: string
  updated_at: string
  version: number
}

export interface ShoppingItem {
  id: string
  household_id: string
  catalog_product_id: string | null
  name_snapshot: string
  category_snapshot: string | null
  quantity: number | null
  unit: string | null
  note: string | null
  state: 'active' | 'purchased' | 'removed'
  added_by: string
  added_at: string
  updated_by: string
  updated_at: string
  purchased_by: string | null
  purchased_at: string | null
  version: number
}

export interface PurchaseEvent {
  id: string
  household_id: string
  shopping_item_id: string
  catalog_product_id: string | null
  name_snapshot: string
  category_snapshot: string | null
  quantity: number | null
  unit: string | null
  note_snapshot: string | null
  purchased_at: string
  purchased_by: string
}

export const UNITS = ['шт.', 'кг', 'г', 'л', 'мл', 'уп.', 'пачка', 'бутылка'] as const

export const CATEGORIES = [
  'Овощи и фрукты', 'Молочное', 'Мясо и рыба', 'Хлеб', 'Бакалея',
  'Напитки', 'Заморозка', 'Бытовое', 'Другое',
] as const

export const NO_CATEGORY = 'Без категории'

export function normName(s: string): string {
  return s.trim().replace(/\s+/g, ' ').toLowerCase()
}

export function cleanText(s: string): string | null {
  const t = s.trim().replace(/\s+/g, ' ')
  return t === '' ? null : t
}

// Количество: необязательное, десятичная запятая или точка, больше нуля.
export type QtyParse = { ok: true; value: number | null } | { ok: false; error: string }
export function parseQty(input: string): QtyParse {
  const t = input.trim().replace(/\s+/g, '').replace(',', '.')
  if (t === '') return { ok: true, value: null }
  if (!/^\d{0,9}(\.\d{0,3})?$/.test(t) || t === '.') return { ok: false, error: 'Количество: число, например 1,5' }
  const v = Number(t)
  if (!(v > 0)) return { ok: false, error: 'Количество должно быть больше нуля' }
  return { ok: true, value: Math.round(v * 1000) / 1000 }
}

export function qtyToInput(v: number | null): string {
  return v == null ? '' : String(Number(v)).replace('.', ',')
}

export function formatQty(q: number | null, unit: string | null): string {
  if (q == null) return unit ?? ''
  const n = Number(q).toLocaleString('ru-RU', { maximumFractionDigits: 3 })
  return unit ? `${n} ${unit}` : n
}

// P5: складывать можно, только если у обеих строк есть количество и единица совпадает.
export function canMergeQty(a: { quantity: number | null; unit: string | null }, b: { quantity: number | null; unit: string | null }) {
  return a.quantity != null && b.quantity != null && (a.unit ?? '') === (b.unit ?? '')
}

export function categoryOrder(c: string | null): number {
  if (!c) return 1000
  const i = (CATEGORIES as readonly string[]).indexOf(c)
  return i === -1 ? 500 : i
}

export function groupByCategory<T>(items: T[], cat: (x: T) => string | null): { category: string; items: T[] }[] {
  const map = new Map<string, T[]>()
  for (const it of items) {
    const k = cat(it) ?? ''
    if (!map.has(k)) map.set(k, [])
    map.get(k)!.push(it)
  }
  return [...map.entries()]
    .sort(([a], [b]) => categoryOrder(a || null) - categoryOrder(b || null) || a.localeCompare(b, 'ru'))
    .map(([k, v]) => ({ category: k || NO_CATEGORY, items: v }))
}

const timeFmt = new Intl.DateTimeFormat('ru-RU', { hour: '2-digit', minute: '2-digit' })
const dayFmt = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long' })
const dayYearFmt = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })

export function dayLabel(iso: string, now = new Date()): string {
  const d = new Date(iso)
  const start = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime()
  const diff = Math.round((start(now) - start(d)) / 86400000)
  if (diff === 0) return 'Сегодня'
  if (diff === 1) return 'Вчера'
  return d.getFullYear() === now.getFullYear() ? dayFmt.format(d) : dayYearFmt.format(d)
}

export function timeLabel(iso: string): string {
  return timeFmt.format(new Date(iso))
}

export function whenLabel(iso: string): string {
  const day = dayLabel(iso)
  return `${day === 'Сегодня' || day === 'Вчера' ? day.toLowerCase() : day}, ${timeLabel(iso)}`
}
