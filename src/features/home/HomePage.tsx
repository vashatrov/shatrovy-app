import { lazy, Suspense, useState } from 'react'
import { ChevronDown, ChevronUp, SquareKanban } from 'lucide-react'
import type { Family } from '../../app/useFamily'
import { MenuButton } from '../../components/Menu'
import type { PersonalAccess } from '../../lib/access'
import { SECTIONS, type Section } from '../../lib/sections'
import { href } from '../../lib/router'

// Карточки тянут код «Продуктов», «Фильмов» и «Хранения», поэтому грузятся отдельно от ядра.
const FamilyCards = lazy(() => import('./FamilyCards').then(module => ({ default: module.FamilyCards })))
const FamilyEntries = lazy(() => import('./FamilyEntries').then(module => ({ default: module.FamilyEntries })))

const primaryKeys = new Set(['products', 'films', 'storage'])
const otherSections = SECTIONS.filter((section) => !primaryKeys.has(section.key))
const deeds = { key: 'deeds', title: 'Дела', icon: SquareKanban }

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

/** «Семья» с входами в разделы. Для того, у кого нет личного дня, это первый экран с покупками и фильмом. */
export function HomePage({ family, access }: { family: Family; access: PersonalAccess }) {
  const [showOther, setShowOther] = useState(false)
  const DisclosureIcon = showOther ? ChevronUp : ChevronDown
  const name = family.me.displayName

  return (
    <div className="sh-page sh-home">
      <header className="sh-home-header">
        <div className="sh-home-bar">
          <MenuButton name={name} />
          {!access.journal && <p className="sh-home-date">{shortDate()}</p>}
        </div>
        {access.journal && <p className="sh-home-eyebrow">Общее пространство</p>}
        <h1 className="sh-page-title">{access.journal ? 'Семья' : `Привет, ${name}!`}</h1>
      </header>
      <Suspense fallback={<div className="sh-spinner sh-spinner-inline" role="status" aria-label="Загрузка" />}>
        {access.journal ? <FamilyEntries family={family} /> : <FamilyCards family={family} />}
      </Suspense>
      {!access.journal && access.deeds && <SectionGrid sections={[deeds]} />}
      <div className="sh-stack">
        <button type="button" className="sh-pill" aria-expanded={showOther}
          aria-controls="sh-other-sections" onClick={() => setShowOther((visible) => !visible)}>
          {showOther ? 'Скрыть остальные разделы' : 'Все разделы'}
          <DisclosureIcon aria-hidden="true" size={16} />
        </button>
        <div id="sh-other-sections" hidden={!showOther}>
          {showOther && <SectionGrid sections={otherSections} />}
        </div>
      </div>
    </div>
  )
}
