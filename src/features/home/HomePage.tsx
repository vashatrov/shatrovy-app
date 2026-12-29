import { lazy, Suspense, useState } from 'react'
import { ChevronDown, ChevronUp, ClipboardList } from 'lucide-react'
import type { Family } from '../../app/useFamily'
import type { PersonalAccess } from '../../lib/access'
import { SECTIONS, type Section } from '../../lib/sections'
import { href } from '../../lib/router'

// Карточки тянут код «Продуктов» и «Фильмов», поэтому грузятся отдельно от ядра.
const FamilyCards = lazy(() => import('./FamilyCards').then(module => ({ default: module.FamilyCards })))

const primaryKeys = new Set(['products', 'films', 'storage'])
const otherSections = SECTIONS.filter((section) => !primaryKeys.has(section.key))
const tiles = SECTIONS.filter((section) => section.key === 'films' || section.key === 'storage')
const deeds = { key: 'deeds', title: 'Дела', icon: ClipboardList }

const shortDate = () => {
  const text = new Intl.DateTimeFormat('ru', { timeZone: 'Europe/Moscow', weekday: 'short', day: 'numeric', month: 'long' }).format(new Date())
  return text.charAt(0).toUpperCase() + text.slice(1)
}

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

/** Семейный экран. Для того, у кого нет личного дашборда, он же первый экран. */
export function HomePage({ family, access }: { family: Family; access: PersonalAccess }) {
  const [showOther, setShowOther] = useState(false)
  const DisclosureIcon = showOther ? ChevronUp : ChevronDown
  const name = family.me.displayName
  // У владельца дашборда внизу личные разделы, поэтому семейные открываются отсюда.
  const extra = access.journal ? tiles : access.deeds ? [deeds] : []

  return (
    <div className="sh-page sh-home">
      <header className="sh-page-header sh-home-header">
        <div>
          <p className="sh-muted sh-small">{access.journal ? family.householdName : shortDate()}</p>
          <h1 className="sh-page-title">{access.journal ? 'Семья' : `Привет, ${name}!`}</h1>
        </div>
        <a className="sh-avatar" href={href('/profile')} aria-label="Профиль">{name.trim().charAt(0).toUpperCase()}</a>
      </header>
      <Suspense fallback={<div className="sh-spinner sh-spinner-inline" role="status" aria-label="Загрузка" />}>
        <FamilyCards family={family} />
      </Suspense>
      {extra.length > 0 && <SectionGrid sections={extra} />}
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
