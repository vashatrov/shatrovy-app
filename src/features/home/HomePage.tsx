import { useEffect, useState } from 'react'
import { ClipboardList, HeartPulse, LayoutDashboard } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { SECTIONS } from '../../lib/sections'
import { href } from '../../lib/router'

import { usePilotAccess } from '../deeds/usePilotAccess'

const deeds = { key: 'deeds', title: 'Дела', icon: ClipboardList }
const health = { key: 'health', title: 'Здоровье', icon: HeartPulse }
const dashboard = { key: 'dashboard', title: 'Мой дашборд', icon: LayoutDashboard }

export function SectionGrid({ showDashboard = false, showDeeds = false }: { showDashboard?: boolean; showDeeds?: boolean } = {}) {
  const sections = [...SECTIONS.slice(0, 3), ...(showDashboard ? [dashboard] : []), ...(showDeeds ? [deeds] : []), ...(showDashboard ? [health] : []), ...SECTIONS.slice(3)]
  return (
    <ul className="sh-grid" role="list">
      {sections.map((s) => (
        <li key={s.key}>
          <a className="sh-tile" href={href('/s/' + s.key)}>
            <span className="sh-tile-icon"><s.icon aria-hidden="true" size={22} /></span>
            <span className="sh-tile-title">{s.title}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function HomePage({ householdName, myName, userId }: { householdName: string; myName: string; userId: string }) {
  const showDeeds = usePilotAccess(userId)
  const [authorizedUser, setAuthorizedUser] = useState<string>()
  useEffect(() => {
    let active = true
    void supabase.from('private_dashboards').select('owner_id').eq('owner_id', userId).maybeSingle()
      .then(({ data }) => { if (active) setAuthorizedUser(data?.owner_id) })
    return () => { active = false }
  }, [userId])

  return (
    <div className="sh-page">
      <header className="sh-page-header">
        <p className="sh-muted">Привет, {myName}</p>
        <h1 className="sh-page-title">{householdName}</h1>
      </header>
      <SectionGrid showDashboard={authorizedUser === userId} showDeeds={showDeeds} />
    </div>
  )
}
