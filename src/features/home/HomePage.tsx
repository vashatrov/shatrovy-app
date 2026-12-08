import { useEffect, useState } from 'react'
import { ChevronDown, ChevronUp, ClipboardList, HeartPulse, LayoutDashboard } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { SECTIONS, type Section } from '../../lib/sections'
import { href } from '../../lib/router'

import { usePilotAccess } from '../deeds/usePilotAccess'

const deeds = { key: 'deeds', title: 'Дела', icon: ClipboardList }
const health = { key: 'health', title: 'Здоровье', icon: HeartPulse }
const dashboard = { key: 'dashboard', title: 'Мой дашборд', icon: LayoutDashboard }

// These sections have a working screen. Keep the remaining routes available
// without implying that their placeholder screens are already implemented.
const primaryKeys = new Set(['products', 'films', 'storage'])
const primarySections = SECTIONS.filter((section) => primaryKeys.has(section.key))
const otherSections = SECTIONS.filter((section) => !primaryKeys.has(section.key))

function SectionGrid({ sections }: { sections: (Pick<Section, 'title' | 'icon'> & { key: string })[] }) {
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
  const [showOther, setShowOther] = useState(false)
  useEffect(() => {
    let active = true
    void supabase.from('private_dashboards').select('owner_id').eq('owner_id', userId).maybeSingle()
      .then(({ data }) => { if (active) setAuthorizedUser(data?.owner_id) })
    return () => { active = false }
  }, [userId])

  const showDashboard = authorizedUser === userId
  const sections = [
    ...primarySections,
    ...(showDashboard ? [dashboard] : []),
    ...(showDeeds ? [deeds] : []),
    ...(showDashboard ? [health] : []),
  ]
  const DisclosureIcon = showOther ? ChevronUp : ChevronDown

  return (
    <div className="sh-page">
      <header className="sh-page-header">
        <p className="sh-muted">Привет, {myName}</p>
        <h1 className="sh-page-title">{householdName}</h1>
      </header>
      <SectionGrid sections={sections} />
      <div className="sh-stack">
        <button type="button" className="sh-btn sh-btn-secondary" aria-expanded={showOther}
          aria-controls="sh-other-sections" onClick={() => setShowOther((visible) => !visible)}>
          {showOther ? 'Скрыть остальные разделы' : 'Все разделы'}
          <DisclosureIcon aria-hidden="true" size={18} />
        </button>
        <div id="sh-other-sections" hidden={!showOther}>
          {showOther && <SectionGrid sections={otherSections} />}
        </div>
      </div>
    </div>
  )
}
