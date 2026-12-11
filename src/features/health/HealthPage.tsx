import { desktopLayout } from '../../lib/desktop'
import { observeVisibleViewport, visibleViewport } from '../../lib/visibleViewport'
import { useEffect, useRef, useState } from 'react'
import { FullError, FullLoading } from '../../components/Feedback'
import { href } from '../../lib/router'
import { supabase } from '../../lib/supabase'
import { NotFoundPage } from '../section/NotFoundPage'
import { deleteFoodEntry, frameEntry, isKind, journalDay, readJournal, saveJournalEntry } from './journal'
import { getFoodReminder, isPushReady, scheduleFoodReminder, cancelFoodReminder, type FoodReminder } from '../reminders/api'
import { pairedFrame, type Appearance } from '../../lib/appearance'
import rawTemplate from './health.html?raw'

const template = pairedFrame(rawTemplate)

type Entries = Awaited<ReturnType<typeof readJournal>>
const validPreferences = (x: any) => x && (x.layout === 'overview' || x.layout === 'tabs') && isKind(x.journal)

export function HealthPage({ userId, journal, appearance }: { userId: string; journal?: string; appearance: Appearance }) {
  const [result, setResult] = useState<Entries | 'denied' | 'error'>()
  const [attempt, setAttempt] = useState(0)
  const frame = useRef<HTMLIFrameElement>(null)
  const port = useRef<MessagePort | null>(null)
  const entries = useRef<Entries>([])
  const reminders = useRef<{available:boolean;ready:boolean;current:FoodReminder|null}>({available:false,ready:false,current:null})
  const key = 'shatrovy.health.preferences.' + userId

  useEffect(() => {
    let active = true
    void (async () => {
      try {
        const { data,error } = await supabase.from('private_dashboards').select('owner_id').eq('owner_id',userId).maybeSingle()
        if (!active) return
        if (error) throw error
        if (data?.owner_id !== userId) { setResult('denied'); return }
        const rows = await readJournal(userId)
        if (!active) return
        entries.current = rows
        setResult(rows)
        void Promise.all([getFoodReminder(),isPushReady()]).then(([current,ready])=>{
          if (!active) return
          reminders.current = {available:true,ready,current}
          port.current?.postMessage({type:'meal-reminder-config',mealReminders:true,mealPushReady:ready,mealReminder:current})
        }).catch(()=>{ /* The journal works even when reminders are unavailable. */ })
      } catch { if (active) setResult('error') }
    })()
    return () => { active = false; port.current?.close(); port.current = null }
  }, [userId, attempt])

  useEffect(() => { port.current?.postMessage({ type: 'theme', appearance }) }, [appearance])

  function syncJournalViewport() {
    const node = frame.current
    const bounds = node?.getBoundingClientRect()
    if (!node || !bounds || !port.current || bounds.height <= 0) return
    const visual = visibleViewport()
    const top = Math.max(0, visual.top - bounds.top)
    const main = node.closest('.sh-main')
    const safeBottom = main && window.matchMedia('(max-width: 899px)').matches
      ? Number.parseFloat(window.getComputedStyle(main).paddingBottom) || 0 : 0
    const bottom = Math.max(safeBottom, bounds.bottom - visual.bottom)
    if (top + bottom < bounds.height) port.current.postMessage({ type: 'viewport', top, bottom, safeBottom, height: bounds.height - top - bottom, keyboard: visual.keyboard, desktop: desktopLayout() })
  }

  useEffect(() => {
    const node = frame.current
    if (!node) return
    const observer = new ResizeObserver(syncJournalViewport)
    observer.observe(node)
    const stopViewport = observeVisibleViewport(syncJournalViewport)
    return () => {
      observer.disconnect()
      stopViewport()
    }
  }, [result, journal])

  function ready() {
    const target = frame.current?.contentWindow
    if (!target) return
    port.current?.close()
    const { port1,port2 } = new MessageChannel()
    port.current = port1
    let preferences: unknown = null
    try { preferences = JSON.parse(localStorage.getItem(key) ?? 'null') } catch { /* optional storage */ }
    let pending = false
    let reminderPending = false
    port1.onmessage = async ({ data }) => {
      if (!data || typeof data !== 'object') return
      if (data.type === 'preferences' && validPreferences(data)) {
        try { localStorage.setItem(key,JSON.stringify({layout:data.layout,journal:data.journal})) } catch { /* optional storage */ }
      }
      if (data.type === 'meal-reminder-settings' && reminders.current.available) window.location.hash = href('/profile')
      if (data.type === 'meal-reminder' && reminders.current.available && !reminderPending &&
        Number.isSafeInteger(data.request) && typeof data.entryId === 'string') {
        reminderPending = true
        try {
          if (data.action === 'schedule' && entries.current.some(x=>x.kind==='food' && x.id===data.entryId)) {
            reminders.current.current = await scheduleFoodReminder(data.entryId)
          } else if (data.action === 'cancel') {
            await cancelFoodReminder(data.entryId)
            reminders.current.current = await getFoodReminder()
          } else throw new Error('Напоминание не найдено.')
          if (port.current===port1) port1.postMessage({type:'meal-reminder-result',request:data.request,mealReminder:reminders.current.current})
        } catch (e) {
          if (port.current===port1) port1.postMessage({type:'meal-reminder-result',request:data.request,
            message:e instanceof Error ? e.message : 'Не удалось изменить напоминание.'})
        } finally { reminderPending = false }
      }
      if (data.type === 'delete-food' && !pending && Number.isSafeInteger(data.request)) {
        pending = true
        try {
          const id = await deleteFoodEntry(userId, data.id, data.revision, entries.current.find(x => x.id === data.id))
          entries.current = entries.current.filter(x => x.id !== id)
          // The database cancels only a reminder linked to the deleted meal.
          if (reminders.current.current?.mealId === id) reminders.current.current = null
          if (port.current === port1) port1.postMessage({type:'food-deleted',request:data.request,id})
        } catch (e) {
          if (port.current === port1) port1.postMessage({type:'food-deleted',request:data.request,
            message:e instanceof Error && e.message === 'Conflict'
              ? 'Эта запись изменилась или уже удалена. Обнови журнал перед повторной попыткой.'
              : 'Не удалось удалить запись. Попробуй ещё раз.'})
        } finally { pending = false }
        return
      }
      if (data.type === 'save' && !pending && Number.isSafeInteger(data.request) && data.entry && typeof data.entry === 'object') {
        pending = true
        try {
          const saved = await saveJournalEntry(userId, data.entry, entries.current.find(x => x.id === data.entry.id))
          entries.current = [saved, ...entries.current.filter(x => x.id !== saved.id)]
          let reminderUpdate = {}
          if (saved.kind==='food' && reminders.current.available && reminders.current.current) {
            // A newer meal invalidates the older timer inside the journal write transaction.
            try {
              reminders.current.current = await getFoodReminder()
              reminderUpdate = {mealReminder:reminders.current.current}
            } catch { /* Do not treat an optional refresh failure as a journal write failure. */ }
          }
          if (port.current === port1) port1.postMessage({type:'saved',request:data.request,entry:frameEntry(saved),...reminderUpdate})
        } catch (e) {
          if (port.current === port1) port1.postMessage({type:'saved',request:data.request,
            message:e instanceof Error && e.message === 'Conflict'
              ? 'Эту запись уже изменили. Закрой форму и обнови журнал перед правкой.'
              : 'Не удалось сохранить. Заполненные поля остались в форме; попробуй ещё раз.'})
        } finally { pending = false }
      }
    }
    target.postMessage({type:'health:init',appearance,desktop:desktopLayout(),entries:entries.current.map(frameEntry),day:journalDay(),
      journal: isKind(journal) ? journal : null,
      mealReminders:reminders.current.available, mealPushReady:reminders.current.ready, mealReminder:reminders.current.current,
      preferences:validPreferences(preferences) ? preferences : null}, '*', [port2])
    syncJournalViewport()
  }

  if (!result) return <FullLoading layout="health" />
  if (result === 'denied') return <NotFoundPage />
  if (result === 'error') return <FullError message="Не удалось загрузить журнал здоровья." onRetry={() => {
    setResult(undefined); setAttempt(value => value + 1)
  }} />
  return <div className="sh-dashboard-page sh-health-page">
    <header className="sh-dashboard-header"><a className="sh-dashboard-back" href={href('/')}>← Разделы</a></header>
    <iframe key={journal} title="Здоровье" className="sh-dashboard-frame sh-health-frame" sandbox="allow-scripts allow-forms"
      srcDoc={template} ref={frame} onLoad={ready} />
  </div>
}
