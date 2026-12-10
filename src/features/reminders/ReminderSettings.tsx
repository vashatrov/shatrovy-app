import { useEffect, useState } from 'react'
import { Bell } from 'lucide-react'
import { disablePush, enablePush, getPushKey, isPushReady, prefDefaults, pushSupported, readReminderSettings, setReminderSettings, type ReminderPrefs } from './api'

const categories = [{label:'Сон',kind:'sleep'}, {label:'Вес',kind:'weight'}] as const

export function ReminderSettings({canOpen}:{canOpen:boolean}) {
  const [prefs,setPrefs] = useState<ReminderPrefs>(prefDefaults)
  const [state,setState] = useState<'loading'|'ready'|'off'|'error'>('loading')
  const [publicKey,setPublicKey] = useState('')
  const [busy,setBusy] = useState(false)
  const [hasDevice,setHasDevice] = useState(false)
  const [message,setMessage] = useState('')
  const [attempt,setAttempt] = useState(0)
  useEffect(()=>{
    if (!canOpen) return
    let current=true
    void (async()=>{
      try {
        const [settings,ready] = await Promise.all([readReminderSettings(),isPushReady()])
        if (!current) return
        setPrefs(settings ?? prefDefaults); setHasDevice(Boolean(settings?.subscription)); setState(ready?'ready':'off')
        if (pushSupported() && !ready) setPublicKey(await getPushKey())
      } catch {
        if (current) { setState('error'); setMessage('Не удалось загрузить напоминания. Попробуй ещё раз.') }
      }
    })()
    return ()=>{current=false}
  },[canOpen,attempt])

  async function save(change:Partial<ReminderPrefs>) {
    if (busy) return
    setBusy(true);setMessage('')
    const before = prefs
    setPrefs({...prefs,...change})
    try { setPrefs(await setReminderSettings(change)) }
    catch { setPrefs(before);setMessage('Настройки не сохранились. Попробуй ещё раз.') }
    finally { setBusy(false) }
  }
  async function switchDevice() {
    if (busy) return
    setBusy(true);setMessage('')
    try {
      if (state==='ready') { await disablePush();setState('off');setHasDevice(false);if (!publicKey) setPublicKey(await getPushKey()) }
      else { setPrefs(await enablePush(publicKey));setState('ready');setHasDevice(true) }
    } catch {
      setMessage(pushSupported() && Notification.permission==='denied'
        ? 'Уведомления запрещены. Разреши их для Shatrovs в настройках iPhone.'
        : 'Не удалось изменить уведомления. Попробуй ещё раз.')
    } finally {setBusy(false)}
  }
  if (!canOpen) return null
  return <section className="sh-card sh-stack" aria-labelledby="sh-health-reminder-heading">
    <h2 className="sh-card-title sh-reminders-title" id="sh-health-reminder-heading"><Bell size={20} aria-hidden="true"/> Напоминания</h2>
    <p className="sh-muted sh-small">Сон и вес: уведомление придёт, только если сегодня нет записи. Время московское.</p>
    {categories.map(({label,kind}) => {
      const enabled = `${kind}_enabled` as const
      const time = `${kind}_time` as const
      return <div className="sh-reminders-row" key={kind}>
        <label><input type="checkbox" checked={prefs[enabled]} disabled={busy || state==='loading' || state==='error'} onChange={e=>void save({[enabled]:e.target.checked})}/> {label}</label>
        <label className="sh-reminders-time" data-disabled={busy || !prefs[enabled] || state==='loading' || state==='error'}>
          <span aria-hidden="true">{prefs[time].slice(0,5)}</span>
          <input type="time" aria-label={`Время напоминания: ${label.toLowerCase()}`} value={prefs[time].slice(0,5)}
          disabled={busy || !prefs[enabled] || state==='loading' || state==='error'} onChange={e=>{
            if (/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(e.target.value)) void save({[time]:e.target.value})
          }}/>
        </label>
      </div>
    })}
    {state==='loading' && <p className="sh-muted sh-small" role="status">Загружаю настройки…</p>}
    {state==='error' && <button className="sh-btn sh-btn-secondary" onClick={()=>{setState('loading');setMessage('');setAttempt(x=>x+1)}}>Повторить</button>}
    {state==='off' && !pushSupported() && <p className="sh-muted sh-small">Чтобы получать пуши, открой «Шатровы» с экрана «Домой» на iPhone.</p>}
    {state==='off' && hasDevice && <p className="sh-muted sh-small">Пуши уже подключены на другом устройстве. Включение здесь перенесёт доставку на этот iPhone.</p>}
    {state==='ready' && <p className="sh-small" role="status">Уведомления включены на этом устройстве.</p>}
    {(state==='ready' || (state==='off' && pushSupported())) && <button className="sh-btn sh-btn-secondary" disabled={busy || (state!=='ready' && !publicKey)}
      onClick={()=>void switchDevice()}>{state==='ready'?'Отключить уведомления':'Включить уведомления'}</button>}
    {message && <p className="sh-small" role="alert">{message}</p>}
  </section>
}
