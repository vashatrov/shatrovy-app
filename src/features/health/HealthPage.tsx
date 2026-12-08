import { useEffect, useRef, useState } from 'react'
import { FullLoading } from '../../components/Feedback'
import { href } from '../../lib/router'
import { supabase } from '../../lib/supabase'
import { NotFoundPage } from '../section/NotFoundPage'
import template from './health.html?raw'

const journals = ['run', 'weight', 'sleep', 'food']
const valid = (value: unknown) => {
  const x = value as { layout?: unknown; journal?: unknown } | null
  return !!x && (x.layout === 'overview' || x.layout === 'tabs') &&
    typeof x.journal === 'string' && journals.includes(x.journal)
}
export function HealthPage({ userId }: { userId: string }) {
  const [access, setAccess] = useState<boolean>()
  const frame = useRef<HTMLIFrameElement>(null)
  const port = useRef<MessagePort | null>(null)
  const key = 'shatrovy.health.preview.preferences.' + userId

  useEffect(() => {
    let active = true
    void supabase.from('private_dashboards').select('owner_id').eq('owner_id', userId).maybeSingle()
      .then(({ data, error }) => { if (active) setAccess(!error && data?.owner_id === userId) })
    return () => { active = false; port.current?.close(); port.current = null }
  }, [userId])

  function ready() {
    const target = frame.current?.contentWindow
    if (!target) return
    port.current?.close()
    const channel = new MessageChannel()
    port.current = channel.port1
    let preferences: unknown = null
    try { preferences = JSON.parse(localStorage.getItem(key) ?? 'null') } catch { /* optional storage */ }
    channel.port1.onmessage = ({ data }) => {
      if (!valid(data)) return
      try { localStorage.setItem(key, JSON.stringify({ layout: data.layout, journal: data.journal })) } catch { /* optional storage */ }
    }
    target.postMessage({ type: 'health-preview:init', preferences: valid(preferences) ? preferences : null }, '*', [channel.port2])
  }

  if (access === undefined) return <FullLoading />
  if (!access) return <NotFoundPage />
  return <div className="sh-dashboard-page sh-health-page">
    <header className="sh-dashboard-header"><a className="sh-dashboard-back" href={href('/')}>← Разделы</a></header>
    <iframe title="Здоровье" className="sh-dashboard-frame sh-health-frame" sandbox="allow-scripts allow-forms"
      srcDoc={template} ref={frame} onLoad={ready} />
  </div>
}
