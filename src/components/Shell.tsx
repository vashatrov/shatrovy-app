import { useEffect, useRef, type ReactNode, type TouchEvent } from 'react'
import { House, Search, Sun } from 'lucide-react'
import { SECTIONS } from '../lib/sections'
import { DESKTOP_LAYOUT } from '../lib/desktop'
import type { PersonalAccess } from '../lib/access'
import { initial, menuGroups, MenuLinks, PhoneMenu } from './Menu'
import { backWithinApp, href, isPersonal, type Route } from '../lib/router'

const sharedPrimary = SECTIONS.filter(s => ['products', 'films', 'storage'].includes(s.key))
const sharedOther = SECTIONS.filter(s => !sharedPrimary.includes(s))
type NavItem = { path: string; label: string; icon: typeof House; active: boolean }

// Нижние вкладки LU: свой день и «Семья». У кого личного дня нет, внизу рабочие семейные разделы.
function mobileNav(route: Route, access: PersonalAccess): NavItem[] {
  const key = route.name === 'section' ? route.key : ''
  if (access.journal) return [
    { path: '/', label: 'Мой день', icon: Sun, active: route.name === 'home' || isPersonal(key) },
    { path: '/sections', label: 'Семья', icon: House, active: route.name === 'family' || (key !== '' && !isPersonal(key)) },
  ]
  const own = sharedPrimary.map(s => ({ path: '/s/' + s.key, label: s.title, icon: s.icon, active: key === s.key }))
  return [
    { path: '/', label: 'Главная', icon: House, active: route.name === 'home' || route.name === 'family' || (key !== '' && !own.some(item => item.active)) },
    ...own,
  ]
}

export function Shell({ route, name, access, children }: { route: Route; name: string; access: PersonalAccess; children: ReactNode }) {
  const activeKey = route.name === 'section' ? route.key : route.name === 'home' && access.journal ? 'dashboard' : null
  const groups = access.ready ? menuGroups(route, access) : []
  useEffect(() => {
    const media = matchMedia(DESKTOP_LAYOUT)
    const search = (event: KeyboardEvent) => {
      if (!media.matches || !(event.metaKey || event.ctrlKey) || event.altKey || event.key.toLowerCase() !== 'k' ||
          document.querySelector('#sh-root [aria-modal="true"]')) return
      event.preventDefault()
      window.location.hash = href('/search')
    }
    document.addEventListener('keydown', search)
    return () => document.removeEventListener('keydown', search)
  }, [])
  const touch = useRef<{ id: number; x: number; y: number; start: number } | null>(null)

  useEffect(() => { touch.current = null }, [route])

  function trackEdge(event: TouchEvent) {
    touch.current = null
    if (event.touches.length !== 1 ||
      document.querySelector('#sh-root dialog[open], #sh-root [aria-modal="true"]') ||
      window.innerHeight - (window.visualViewport?.height ?? window.innerHeight) > 140) return
    const finger = event.touches[0]
    touch.current = { id: finger.identifier, x: finger.clientX, y: finger.clientY, start: performance.now() }
  }

  function finishEdge(event: TouchEvent) {
    const start = touch.current
    touch.current = null
    if (!start || event.touches.length || performance.now() - start.start > 850) return
    const finger = Array.from(event.changedTouches).find(value => value.identifier === start.id)
    if (!finger) return
    const dx = finger.clientX - start.x, dy = Math.abs(finger.clientY - start.y)
    if (dx >= 60 && dx > 1.8 * dy) backWithinApp(route)
  }

  return (
    <div className="sh-shell" data-section={activeKey ?? undefined}>
      <aside className="sh-sidebar" aria-label="Боковое меню">
        <div className="sh-sidebar-owner"><span className="sh-avatar" aria-hidden="true">{initial(name)}</span> <strong>{name}</strong></div>
        <nav className="sh-sidebar-links" aria-label="Разделы">
          <MenuLinks groups={groups} />
          <details className="sh-side-more" open={sharedOther.some(s => s.key === activeKey) || undefined}>
            <summary className="sh-menu-link">Все разделы</summary>
            {sharedOther.map(s => (
              <a key={s.key} className="sh-menu-link" href={href('/s/' + s.key)} aria-current={activeKey === s.key ? 'page' : undefined}>
                <s.icon aria-hidden="true" size={20} strokeWidth={1.9} /> <span>{s.title}</span>
              </a>
            ))}
          </details>
        </nav>
        <a className="sh-menu-link sh-side-search" href={href('/search')} aria-label="Поиск по приложению" aria-current={route.name === 'search' ? 'page' : undefined}>
          <Search size={20} strokeWidth={1.9} aria-hidden="true" /> <span>Поиск</span> <kbd>⌘K</kbd>
        </a>
      </aside>
      <main className="sh-main">{children}</main>
      {route.name !== 'home' && <div className="sh-swipe-edge" aria-hidden="true"
        onTouchStart={trackEdge} onTouchEnd={finishEdge} onTouchCancel={() => { touch.current = null }} />}
      <nav className="sh-bottom-nav" aria-label="Навигация">
        {access.ready && mobileNav(route, access).map(item => (
          <a key={item.path} href={href(item.path)} aria-current={item.active ? 'page' : undefined}>
            <item.icon aria-hidden="true" size={23} strokeWidth={2.1} /> <span>{item.label}</span>
          </a>
        ))}
      </nav>
      <PhoneMenu name={name} groups={groups} route={route} />
    </div>
  )
}
