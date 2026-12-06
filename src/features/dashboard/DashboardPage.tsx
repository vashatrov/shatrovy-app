import { useEffect, useRef, useState } from 'react'
import { FullError, FullLoading } from '../../components/Feedback'
import { supabase } from '../../lib/supabase'
import { NotFoundPage } from '../section/NotFoundPage'
import template from './dashboard.html?raw'

type DashboardData = {
  snapshot: Record<string, unknown>
  state: Record<string, unknown>
  revision: number
}

type Result = DashboardData | 'denied' | 'error' | undefined
const saveError = 'Не удалось сохранить. Нажми «Повторить» или продолжи редактирование.'
const conflictError = 'Дашборд изменился в другом окне. Обнови страницу, чтобы загрузить актуальные данные.'

export function DashboardPage({ userId, name }: { userId: string; name: string }) {
  const iframe = useRef<HTMLIFrameElement>(null)
  const [result, setResult] = useState<Result>()
  const [attempt, setAttempt] = useState(0)
  const port = useRef<MessagePort | null>(null)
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

  function initialize(data: DashboardData) {
    const target = iframe.current?.contentWindow
    if (!target) return
    port.current?.close()
    const channel = new MessageChannel()
    port.current = channel.port1
    revision.current = data.revision
    channel.port1.onmessage = ({ data: message }) => {
      if (message?.type === 'save' && message.state && typeof message.state === 'object' && !Array.isArray(message.state)) {
        pending.current = message.state
      } else if (message?.type !== 'retry') {
        return
      }
      void flush()
    }
    // A sandboxed srcdoc has an opaque origin. Transfer only to this frame's window.
    target.postMessage({ type: 'dashboard:init', snapshot: data.snapshot, state: data.state, name }, '*', [channel.port2])
  }

  if (!result) return <FullLoading />
  if (result === 'denied') return <NotFoundPage />
  if (result === 'error') return <FullError message="Не удалось загрузить личный дашборд." onRetry={() => {
    setResult(undefined)
    setAttempt(value => value + 1)
  }} />
  return (
    <iframe
      ref={iframe}
      title="Мой дашборд"
      sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
      srcDoc={template}
      onLoad={() => initialize(result)}
      style={{ display: 'block', width: '100%', height: '100%', border: 0 }}
    />
  )
}
