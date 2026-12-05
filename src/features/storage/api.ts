import { supabase } from '../../lib/supabase'

export type CatalogTable = 'storage_place_types' | 'storage_rooms'
type StorageTable = CatalogTable | 'storage_items' | 'storage_places'

export interface CatalogEntry { id: string; name: string }
interface RecordVersion { id: string; version: number; archived_at: string | null; updated_by: string }
export interface Place extends RecordVersion {
  name: string; type_id: string; room_id: string | null; size: string; note: string
}
export interface Item extends RecordVersion {
  title: string; contents: string; note: string; quantity: number | null
  owner_user_id: string | null; current_place_id: string | null; destination_place_id: string | null; placed_on: string
}

export async function loadStorage(household: string) {
  const [items, places, types, rooms] = await Promise.all([
    supabase.from('storage_items').select('id,version,archived_at,updated_by,title,contents,note,quantity,owner_user_id,current_place_id,destination_place_id,placed_on').eq('household_id', household),
    supabase.from('storage_places').select('id,version,archived_at,updated_by,name,type_id,room_id,size,note').eq('household_id', household),
    supabase.from('storage_place_types').select('id,name').eq('household_id', household).order('name'),
    supabase.from('storage_rooms').select('id,name').eq('household_id', household).order('name'),
  ])
  const error = items.error ?? places.error ?? types.error ?? rooms.error
  if (error) throw error
  return { items: items.data as Item[], places: places.data as Place[], types: types.data as CatalogEntry[], rooms: rooms.data as CatalogEntry[] }
}

export async function saveStorage(household: string, table: StorageTable, changes: Record<string, unknown>, id?: string, version?: number) {
  let request = id
    ? supabase.from(table).update(changes).eq('household_id', household).eq('id', id)
    : supabase.from(table).insert({ ...changes, household_id: household })
  if (version !== undefined) request = request.eq('version', version)
  const { data, error } = await request.select('id').maybeSingle()
  if (error) throw error
  if (!data) throw new Error('Запись уже изменилась. Обновите список и повторите.')
  return data.id as string
}

export async function deleteStorage(household: string, table: 'storage_items' | 'storage_places', id: string, version: number) {
  const { data, error } = await supabase.from(table).delete().eq('household_id', household)
    .eq('id', id).eq('version', version).not('archived_at', 'is', null).select('id').maybeSingle()
  if (error) throw error
  if (!data) throw new Error('Запись уже изменилась. Обновите список и повторите.')
}
