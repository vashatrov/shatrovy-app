import { desktopLayout } from '../../lib/desktop'
import { observeVisibleViewport, visibleViewport } from '../../lib/visibleViewport'
import { Pilot } from '../deeds/Pilot'
import { dashboardJournal, isKind } from '../health/journal'
import { useEffect, useMemo, useRef, useState } from 'react'
import { FullError, FullLoading } from '../../components/Feedback'
import { openMenu } from '../../components/Menu'
import { href } from '../../lib/router'
import { supabase } from '../../lib/supabase'
import { NotFoundPage } from '../section/NotFoundPage'
import { pairedFrame, type Appearance } from '../../lib/appearance'
import rawTemplate from './dashboard.html?raw'

const template = pairedFrame(rawTemplate)

type DashboardData = {
  snapshot: Record<string, unknown>
  state: Record<string, unknown>
  revision: number
}

type Result = DashboardData | 'denied' | 'error' | undefined
const saveError = 'Не удалось сохранить. Нажми «Повторить» или продолжи редактирование.'
const conflictError = 'Дашборд изменился в другом окне. Обнови страницу, чтобы загрузить актуальные данные.'

type View = 'day' | 'stats'
// Куда рамка может отправить человека. Любой другой адрес из рамки не открываем.
const destinations: Record<string, string> = { day: '/', stats: '/s/dashboard/stats', deeds: '/s/deeds' }

export function DashboardPage({ userId, name, appearance, view }: { userId: string; name: string; appearance: Appearance; view: View }) {
  const iframe = useRef<HTMLIFrameElement>(null)
  const [result, setResult] = useState<Result>()
  const [attempt, setAttempt] = useState(0)
  const [frameHeight, setFrameHeight] = useState(0)
  const [frameOverlay, setFrameOverlay] = useState(false)
  const [deedsOverlay, setDeedsOverlay] = useState(false)
  const [dashboardPort, setDashboardPort] = useState<MessagePort>()
  const embedded = useMemo(() => dashboardPort && ({
    mount: (html: string, init: object, inner: MessagePort) =>
      dashboardPort.postMessage({type: 'mount-deeds', html, init}, [inner]),
    overlay: setDeedsOverlay,
    height: (height: number) => dashboardPort.postMessage({type: 'deeds-height', height}),
    access: (status: 'enabled' | 'off' | 'error') => dashboardPort.postMessage({type: 'deeds-access', status}),
  }), [dashboardPort])
  const port = useRef<MessagePort | null>(null)
  const healthRefresh = useRef<(() => void) | null>(null)
  const pending = useRef<Record<string, unknown> | null>(null)
  const saving = useRef(false)
  const revision = useRef(0)
  const conflict = useRef(false)

  useEffect(() => {
    let active = true
    void supabase.from('private_dashboards')
      .select('snapshot,state,revision').eq('owner_id', userId).maybeSingle()
      .then(({ data, error }) => {
        if (!active) return
        setResult(error ? 'error' : data ?? 'denied')
      })
    return () => { active = false }
  }, [attempt, userId])

  useEffect(() => () => { port.current?.close(); port.current = null }, [])

  useEffect(() => {
    const main = iframe.current?.closest('.sh-main')
    if (!main || !(frameOverlay || deedsOverlay)) return
    main.setAttribute('data-frame-overlay', 'true')
    return () => main.removeAttribute('data-frame-overlay')
  }, [frameOverlay, deedsOverlay])

  function syncViewport() {
    const frame = iframe.current
    const scrollport = frame?.closest('.sh-main')
    if (!frame || !scrollport) return
    const bounds = scrollport.getBoundingClientRect()
    const frameRect = frame.getBoundingClientRect()
    const visual = visibleViewport()
    const top = Math.max(bounds.top, frameRect.top, visual.top)
    // Нижние вкладки лежат поверх содержимого: окна и подсказки держим над ними.
    const nav = document.querySelector('#sh-root .sh-bottom-nav')?.getBoundingClientRect()
    const bottom = Math.min(bounds.bottom, visual.bottom, nav?.height ? nav.top : Infinity)
    port.current?.postMessage({
      type: 'viewport',
      offset: Math.max(0, top - frameRect.top),
      pinOffset: Math.max(0, bounds.top - frameRect.top),
      height: Math.max(0, bottom - top),
      keyboard: visual.keyboard,
      desktop: desktopLayout(),
    })
  }

  useEffect(() => {
    const scrollport = iframe.current?.closest('.sh-main')
    if (!scrollport) return
    return observeVisibleViewport(syncViewport)
  }, [result])

  useEffect(() => {
    port.current?.postMessage({ type: 'theme', appearance })
  }, [appearance])

  const viewRef = useRef(view)
  viewRef.current = view
  useEffect(() => {
    port.current?.postMessage({ type: 'view', view })
  }, [view])

  async function flush() {
    if (saving.current || conflict.current || !pending.current) return
    saving.current = true
    while (pending.current && !conflict.current) {
      const state = pending.current
      pending.current = null
      const { data, error } = await supabase.from('private_dashboards')
        .update({ state }).eq('owner_id', userId).eq('revision', revision.current)
        .select('revision').maybeSingle()
      if (error || !data) {
        pending.current ??= state
        conflict.current = !error
        port.current?.postMessage({ type: 'save-status', message: conflict.current ? conflictError : saveError, retry: !conflict.current })
        break
      }
      revision.current = data.revision
      port.current?.postMessage({ type: 'save-status', message: '' })
    }
    saving.current = false
  }

  useEffect(() => {
    const refreshHealth = () => {
      if (!document.hidden) healthRefresh.current?.()
    }
    document.addEventListener('visibilitychange', refreshHealth)
    window.addEventListener('focus', refreshHealth)
    window.addEventListener('pageshow', refreshHealth)
    return () => {
      document.removeEventListener('visibilitychange', refreshHealth)
      window.removeEventListener('focus', refreshHealth)
      window.removeEventListener('pageshow', refreshHealth)
    }
  }, [])

  function initialize(data: DashboardData) {
    const target = iframe.current?.contentWindow
    if (!target) return
    port.current?.close()
    const channel = new MessageChannel()
    port.current = channel.port1
    revision.current = data.revision
    let loadingHealth = false
    async function loadHealth() {
      if (loadingHealth || port.current !== channel.port1) return
      loadingHealth = true
      try {
        const metrics = await dashboardJournal(userId)
        if (port.current === channel.port1) channel.port1.postMessage({ type: 'health', metrics })
      } catch {
        if (port.current === channel.port1) channel.port1.postMessage({ type: 'health', metrics: null })
      } finally {
        loadingHealth = false
      }
    }
    healthRefresh.current = () => void loadHealth()
    let loadingCalendar = false
    async function loadCalendar() {
      if (loadingCalendar) return
      loadingCalendar = true
      try {
        const { data, error } = await supabase.functions.invoke('dashboard-calendar')
        if (port.current === channel.port1) channel.port1.postMessage({ type: 'calendar', result: error ? null : data })
      } catch {
        if (port.current === channel.port1) channel.port1.postMessage({ type: 'calendar', result: null })
      } finally {
        loadingCalendar = false
      }
    }

    const orderKey = 'shatrovy.dashboard.block-order.' + userId
    const keys = ['calendar', 'habits', 'mood', 'shooting', 'health']
    const validOrder = (order: unknown): order is string[] =>
      Array.isArray(order) && order.length === keys.length &&
      new Set(order).size === keys.length && order.every(k => keys.includes(k))
    let order: unknown = null
    try { order = JSON.parse(localStorage.getItem(orderKey) ?? 'null') } catch { /* optional storage */ }

    channel.port1.onmessage = ({ data: message }) => {
      if (message?.type === 'block-order') {
        if (validOrder(message.order)) {
          try { localStorage.setItem(orderKey, JSON.stringify(message.order)) } catch { /* optional storage */ }
        }
        return
      }
      if (message?.type === 'block-scroll') {
        if (Number.isFinite(message.dy)) iframe.current?.closest('.sh-main')?.scrollBy(0, Math.min(20, Math.max(-20, message.dy)))
        return
      }
      if (message?.type === 'open-health-preview') {
        window.location.hash = href('/s/health' + (isKind(message.kind) ? '/' + message.kind : ''))
        return
      }
      if (message?.type === 'open-menu') { openMenu(); return }
      if (message?.type === 'open') {
        if (typeof message.to === 'string' && Object.prototype.hasOwnProperty.call(destinations, message.to)) window.location.hash = href(destinations[message.to])
        return
      }
      if (message?.type === 'refresh-health') { void loadHealth(); return }
      if (message?.type === 'refresh-calendar') {
        void loadCalendar()
        return
      }
      if (message?.type === 'overlay') { setFrameOverlay(message.open === true); return }
      if (message?.type === 'resize') {
        if (Number.isFinite(message.height) && message.height > 0) setFrameHeight(Math.ceil(message.height))
        return
      }
      if (message?.type === 'scroll-to-top') {
        iframe.current?.closest('.sh-main')?.scrollTo(0, 0)
        syncViewport()
        return
      }
      if (message?.type === 'save' && message.state && typeof message.state === 'object' && !Array.isArray(message.state)) {
        pending.current = message.state
      } else if (message?.type !== 'retry') {
        return
      }
      void flush()
    }
    const snapshot = { ...data.snapshot, sleep: [], weight: [], run: [], food: [], events: [] }
    // A sandboxed srcdoc has an opaque origin. Transfer only to this frame's window.
    target.postMessage({ type: 'dashboard:init', snapshot, state: data.state, name, view: viewRef.current, appearance, desktop: desktopLayout(), blockOrder: validOrder(order) ? order : null }, '*', [channel.port2])
    setFrameOverlay(false)
    setDeedsOverlay(false)
    setDashboardPort(channel.port1)
    syncViewport()
    void loadCalendar()
    void loadHealth()

  }

  if (!result) return <FullLoading layout="dashboard" />
  if (result === 'denied') return <NotFoundPage />
  if (result === 'error') return <FullError message="Не удалось загрузить личный дашборд." onRetry={() => {
    setResult(undefined)
    setAttempt(value => value + 1)
  }} />
  return (
    <div className="sh-dashboard-page">
      <header className="sh-dashboard-header">
        <a className="sh-dashboard-back" href={href('/')}>← Разделы</a>
        <h1 className="sh-page-title">Мой дашборд</h1>
      </header>
      {embedded && <Pilot userId={userId} appearance={appearance} mode="dashboard" embedded={embedded} />}
      <iframe
        ref={iframe}
        title="Мой дашборд"
        sandbox="allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
        srcDoc={template}
        onLoad={() => initialize(result)}
        height={frameHeight}
        className="sh-dashboard-frame"
      />
    </div>
  )
}
