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
