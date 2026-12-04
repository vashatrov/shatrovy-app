import type { ReactNode } from 'react'
import { House, LayoutGrid, Search, UserRound } from 'lucide-react'
import { SECTIONS } from '../lib/sections'
import { href, type Route } from '../lib/router'

const NAV = [
  { path: '/', label: 'Главная', icon: House, match: (r: Route) => r.name === 'home' },
  { path: '/search', label: 'Поиск', icon: Search, match: (r: Route) => r.name === 'search' },
  { path: '/sections', label: 'Разделы', icon: LayoutGrid, match: (r: Route) => r.name === 'sections' || r.name === 'section' },
  { path: '/profile', label: 'Профиль', icon: UserRound, match: (r: Route) => r.name === 'profile' },
]

export function Shell({ route, householdName, children }: { route: Route; householdName: string; children: ReactNode }) {
  const activeKey = route.name === 'section' ? route.key : null
  return (
    <div className="sh-shell">
      <aside className="sh-sidebar" aria-label="Разделы">
        <a className="sh-sidebar-title" href={href('/')}>{householdName}</a>
        <nav>
          <a className="sh-side-link" href={href('/')} aria-current={route.name === 'home' ? 'page' : undefined}>
            <House aria-hidden="true" size={20} /> <span>Главная</span>
          </a>
          <a className="sh-side-link" href={href('/search')} aria-current={route.name === 'search' ? 'page' : undefined}>
            <Search aria-hidden="true" size={20} /> <span>Поиск</span>
          </a>
          <div className="sh-side-sep" />
          {SECTIONS.map((s) => (
            <a key={s.key} className="sh-side-link" href={href('/s/' + s.key)} aria-current={activeKey === s.key ? 'page' : undefined}>
              <s.icon aria-hidden="true" size={20} /> <span>{s.title}</span>
            </a>
          ))}
          <div className="sh-side-sep" />
          <a className="sh-side-link" href={href('/profile')} aria-current={route.name === 'profile' ? 'page' : undefined}>
            <UserRound aria-hidden="true" size={20} /> <span>Профиль</span>
          </a>
        </nav>
      </aside>
      <main className="sh-main">{children}</main>
      <nav className="sh-tabbar" aria-label="Навигация">
        {NAV.map((n) => (
          <a key={n.path} className="sh-tab" href={href(n.path)} aria-current={n.match(route) ? 'page' : undefined}>
            <n.icon aria-hidden="true" size={22} />
            <span>{n.label}</span>
          </a>
        ))}
      </nav>
    </div>
  )
}
