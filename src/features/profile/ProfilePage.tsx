import { useEffect, useState } from 'react'
import { ReminderSettings } from '../reminders/ReminderSettings'
import { supabase } from '../../lib/supabase'
import { APP_VERSION } from '../../lib/config'
import type { Family } from '../../app/useFamily'

export function ProfilePage({ family }: { family: Family }) {
  const [busy, setBusy] = useState(false)
  const [healthAccess, setHealthAccess] = useState(false)
  useEffect(() => {
    let current = true
    void supabase.from('private_dashboards').select('owner_id').eq('owner_id', family.me.userId).maybeSingle().then(({data})=>{
      if (current) setHealthAccess(data?.owner_id === family.me.userId)
    })
    return () => { current = false }
  },[family.me.userId])
    return (
    <div className="sh-page">
      <header className="sh-page-header">
        <h1 className="sh-page-title">Профиль</h1>
      </header>
      <section className="sh-card sh-stack">
        <div>
          <p className="sh-card-title">{family.me.displayName}</p>
          <p className="sh-muted sh-small">{family.me.email}</p>
        </div>
        <div>
          <p className="sh-label">Пространство</p>
          <p>{family.householdName}</p>
          <p className="sh-muted sh-small">Участники: {family.members.map((m) => m.displayName).join(' и ')}</p>
        </div>
      </section>
      <ReminderSettings canOpen={healthAccess} />
      <button
        className="sh-btn sh-btn-secondary sh-full" disabled={busy}
        onClick={async () => { setBusy(true); await supabase.auth.signOut(); setBusy(false) }}
      >
        Выйти
      </button>
      <p className="sh-muted sh-small sh-version">Версия {APP_VERSION}</p>
    </div>
  )
}
