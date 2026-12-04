import { SECTIONS } from '../../lib/sections'
import { href } from '../../lib/router'

export function SectionGrid() {
  return (
    <ul className="sh-grid" role="list">
      {SECTIONS.map((s) => (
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

export function HomePage({ householdName, myName }: { householdName: string; myName: string }) {
  return (
    <div className="sh-page">
      <header className="sh-page-header">
        <p className="sh-muted">Привет, {myName}</p>
        <h1 className="sh-page-title">{householdName}</h1>
      </header>
      <SectionGrid />
    </div>
  )
}

export function SectionsPage() {
  return (
    <div className="sh-page">
      <header className="sh-page-header">
        <h1 className="sh-page-title">Разделы</h1>
      </header>
      <ul className="sh-list" role="list">
        {SECTIONS.map((s) => (
          <li key={s.key}>
            <a className="sh-list-row" href={href('/s/' + s.key)}>
              <span className="sh-tile-icon"><s.icon aria-hidden="true" size={20} /></span>
              <span className="sh-list-text">
                <span className="sh-card-title">{s.title}</span>
                <span className="sh-muted sh-small">{s.hint}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
