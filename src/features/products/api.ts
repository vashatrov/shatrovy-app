import { supabase } from '../../lib/supabase'
import { toAppError } from '../../lib/errors'
import type { CatalogItem, PurchaseEvent, ShoppingItem } from './model'

// Чтение идёт напрямую под RLS, любые изменения — только процедурами базы
// (миграция 20261204000002_products.sql): они проверяют членство, версию и повтор.

async function rpc<T>(fn: string, args: Record<string, unknown>): Promise<T> {
  const { data, error } = await supabase.rpc(fn, args)
  if (error) throw toAppError(error)
  return data as T
}

export async function loadActive(householdId: string): Promise<ShoppingItem[]> {
  const { data, error } = await supabase
    .from('shopping_items').select('*')
    .eq('household_id', householdId).eq('state', 'active')
    .order('added_at', { ascending: false }).limit(500)
  if (error) throw toAppError(error)
  return (data ?? []) as ShoppingItem[]
}

export async function loadPurchased(householdId: string): Promise<ShoppingItem[]> {
  const { data, error } = await supabase
    .from('shopping_items').select('*')
    .eq('household_id', householdId).eq('state', 'purchased').eq('purchased_visible', true)
    .order('purchased_at', { ascending: false }).limit(500)
  if (error) throw toAppError(error)
  return (data ?? []) as ShoppingItem[]
}

export async function loadCatalog(householdId: string): Promise<CatalogItem[]> {
  const { data, error } = await supabase
    .from('product_catalog').select('*')
    .eq('household_id', householdId)
    .order('name', { ascending: true }).limit(2000)
  if (error) throw toAppError(error)
  return (data ?? []) as CatalogItem[]
}

export const HISTORY_PAGE = 100

export async function loadHistory(householdId: string, opts: { since?: string; search?: string; limit: number }): Promise<PurchaseEvent[]> {
  let q = supabase.from('purchase_history').select('*').eq('household_id', householdId).is('voided_at', null)
  if (opts.since) q = q.gte('purchased_at', opts.since)
  if (opts.search) q = q.ilike('name_snapshot', `%${opts.search.replace(/[%_\\]/g, (c) => '\\' + c)}%`)
  const { data, error } = await q.order('purchased_at', { ascending: false }).limit(opts.limit)
  if (error) throw toAppError(error)
  return (data ?? []) as PurchaseEvent[]
}

export interface AddInput {
  id: string
  householdId: string
  catalogId: string | null
  name: string
  category: string | null
  quantity: number | null
  unit: string | null
  note: string | null
  saveToCatalog: boolean
  newCatalogId: string | null
}

export const addItem = (i: AddInput) => rpc<ShoppingItem>('shopping_add', {
  p_id: i.id, p_household: i.householdId, p_catalog_id: i.catalogId, p_name: i.name,
  p_category: i.category, p_quantity: i.quantity, p_unit: i.unit, p_note: i.note,
  p_save_to_catalog: i.saveToCatalog, p_new_catalog_id: i.newCatalogId,
})

export const updateItem = (it: { id: string; version: number; name: string; category: string | null; quantity: number | null; unit: string | null; note: string | null }) =>
  rpc<ShoppingItem>('shopping_update', {
    p_id: it.id, p_expected_version: it.version, p_name: it.name, p_category: it.category,
    p_quantity: it.quantity, p_unit: it.unit, p_note: it.note,
  })

export const removeItem = (id: string) => rpc<ShoppingItem>('shopping_remove', { p_id: id })
export const purchaseItem = (id: string) => rpc<PurchaseEvent>('shopping_purchase', { p_id: id })
export const returnPurchased = (item: ShoppingItem) =>
  rpc<ShoppingItem>('shopping_return_purchased', { p_id: item.id, p_expected_version: item.version })

export const clearPurchased = (householdId: string, items: ShoppingItem[]) =>
  rpc<string[]>('shopping_clear_purchased', {
    p_household: householdId, p_items: items.map(({ id, version }) => ({ id, version })),
  })

export const saveCatalog = (c: { id: string; householdId: string; name: string; category: string | null; quantity: number | null; unit: string | null; note: string | null; version: number | null }) =>
  rpc<CatalogItem>('catalog_save', {
    p_id: c.id, p_household: c.householdId, p_name: c.name, p_category: c.category,
    p_usual_quantity: c.quantity, p_usual_unit: c.unit, p_note: c.note, p_expected_version: c.version,
  })

export const setCatalogArchived = (id: string, archived: boolean) =>
  rpc<CatalogItem>('catalog_set_archived', { p_id: id, p_archived: archived })
