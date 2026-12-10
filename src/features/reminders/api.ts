import { supabase } from '../../lib/supabase'

export type ReminderPrefs = {
  sleep_enabled: boolean; sleep_time: string; weight_enabled: boolean; weight_time: string
}
export type FoodReminder = { dueAt: string; mealId: string }
type DeclarativeWindow = Window & { pushManager?: PushManager }
type Device = { endpoint?: string }
const manager = () => (window as DeclarativeWindow).pushManager
export const pushSupported = () => Boolean(manager() && 'Notification' in window)
const columns = 'sleep_enabled,sleep_time,weight_enabled,weight_time,subscription'
export const prefDefaults: ReminderPrefs = { sleep_enabled: true, sleep_time: '13:00', weight_enabled: true, weight_time: '13:00' }

export async function readReminderSettings() {
  const {data,error} = await supabase.from('private_health_reminder_settings').select(columns).maybeSingle()
  if (error) throw error
  return data as (ReminderPrefs & {subscription: Device | null}) | null
}

async function upsertPrivateSettings(values: Partial<ReminderPrefs> & {subscription?: object | null; subscribed_at?: string}) {
  const row = await readReminderSettings()
  const table = supabase.from('private_health_reminder_settings')
  // An owner can only see and update one row. Filter explicitly even though RLS also applies.
  const {data:{user},error: authError} = await supabase.auth.getUser()
  if (authError || !user) throw new Error('Войди в приложение')
  const result = await (row ? table.update(values).eq('owner_id',user.id) : table.insert(values))
    .select(columns).single()
  if (result.error) throw result.error
  return result.data as ReminderPrefs & {subscription: Device | null}
}

export const setReminderSettings = (prefs: Partial<ReminderPrefs>) => upsertPrivateSettings(prefs)
export async function getPushKey() {
  const {data,error} = await supabase.functions.invoke<{publicKey:string}>('health-reminders',{method:'GET'})
  if (error || !data?.publicKey || !/^[A-Za-z0-9_-]{87}$/.test(data.publicKey)) throw new Error('Уведомления не настроены')
  return data.publicKey
}

export async function isPushReady() {
  if (!pushSupported() || Notification.permission !== 'granted') return false
  const [active,settings] = await Promise.all([manager()!.getSubscription(),readReminderSettings()])
  return Boolean(active?.endpoint && active.endpoint === settings?.subscription?.endpoint)
}

export async function enablePush(publicKey:string) {
  const m = manager()
  if (!m) throw new Error('Открой «Шатровы» с экрана «Домой» на iPhone.')
  // Must run in the user's tap, before any network calls.
  const padded = publicKey.replace(/-/g,'+').replace(/_/g,'/').padEnd(88,'=')
  const subscription = await m.subscribe({userVisibleOnly:true, applicationServerKey:Uint8Array.from(atob(padded),c=>c.charCodeAt(0))})
  const data = await upsertPrivateSettings({subscription:subscription.toJSON(),subscribed_at:new Date().toISOString()})
  return data
}

export async function disablePush() {
  // Stop server delivery first, and only release this browser's subscription after that.
  await upsertPrivateSettings({subscription:null})
  const subscription = await manager()?.getSubscription()
  if (subscription) await subscription.unsubscribe()
}

function decoded(row: {due_at:string;meal_id:string}): FoodReminder { return {dueAt:row.due_at,mealId:row.meal_id} }

export async function getFoodReminder(): Promise<FoodReminder | null> {
  const {data,error} = await supabase.from('private_food_reminders').select('due_at,meal_id')
    .gt('due_at',new Date().toISOString()).maybeSingle()
  if (error) throw error
  return data ? decoded(data) : null
}
export async function scheduleFoodReminder(mealId:string): Promise<FoodReminder> {
  if (!await isPushReady()) throw new Error('Сначала включи уведомления в «Профиле».')
  const {data,error} = await supabase.rpc('schedule_private_food_reminder',{p_meal:mealId}).single()
  if (error || !data) throw new Error('Не удалось поставить напоминание. Проверь время последней записи.')
  return decoded(data as {due_at:string;meal_id:string})
}
export async function cancelFoodReminder(mealId:string) {
  const {error} = await supabase.from('private_food_reminders').delete().eq('meal_id',mealId)
  if (error) throw new Error('Не удалось отменить напоминание.')
}
