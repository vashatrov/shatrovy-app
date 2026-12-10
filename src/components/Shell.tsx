import { useEffect, useRef, useState, type ReactNode, type TouchEvent } from 'react'
import { ChevronLeft, Gauge, House, LayoutGrid, Menu, Search, UserRound, X } from 'lucide-react'
import { SECTIONS } from '../lib/sections'
import { backWithinApp, href, type Route } from '../lib/router'

const NAV = [
  { path: '/', label: 'Разделы', icon: LayoutGrid, match: (r: Route) => r.name === 'home' || r.name === 'section' },
  { path: '/search', label: 'Поиск', icon: Search, match: (r: Route) => r.name === 'search' },
  { path: '/profile', label: 'Профиль', icon: UserRound, match: (r: Route) => r.name === 'profile' },
]

export function Shell({ route, householdName, children }: { route: Route; householdName: string; children: ReactNode }) {
  const activeKey = route.name === 'section' ? route.key : null
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const menuPanel = useRef<HTMLElement>(null)
  const touch = useRef<{ id: number; x: number; y: number; start: number } | null>(null)
  const closeMenu = () => { setMenuOpen(false); menuButton.current?.focus({ preventScroll: true }) }

  useEffect(() => {
    if (!menuOpen) return
    menuPanel.current?.querySelector<HTMLElement>('button, a')?.focus({ preventScroll: true })
    const key = (event: KeyboardEvent) => { if (event.key === 'Escape') closeMenu() }
    document.addEventListener('keydown', key)
    const media = matchMedia('(min-width: 900px)')
    const resize = () => { if (media.matches) setMenuOpen(false) }
    media.addEventListener('change', resize)
    return () => { document.removeEventListener('keydown', key); media.removeEventListener('change', resize) }
  }, [menuOpen])

  useEffect(() => { setMenuOpen(false); touch.current = null }, [route])

  function trackEdge(event: TouchEvent) {
    touch.current = null
    if (event.touches.length !== 1 || menuOpen ||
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
      <div className="sh-mobile-toolbar">
        <button ref={menuButton} type="button" className="sh-mobile-menu-toggle" aria-label="Меню"
          aria-expanded={menuOpen} aria-controls={menuOpen ? 'sh-mobile-navigation' : undefined}
          onClick={() => menuOpen ? closeMenu() : setMenuOpen(true)}>
          {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </div>
      <main className="sh-main" inert={menuOpen}>{children}</main>
      {route.name !== 'home' && <div className="sh-swipe-edge" aria-hidden="true"
        onTouchStart={trackEdge} onTouchEnd={finishEdge} onTouchCancel={() => { touch.current = null }} />}
      {menuOpen && <>
        <div className="sh-mobile-menu-scrim" aria-hidden="true" onClick={closeMenu} />
        <nav ref={menuPanel} id="sh-mobile-navigation" className="sh-mobile-menu" aria-label="Навигация">
          {route.name !== 'home' && <button type="button" className="sh-tab" onClick={() => {
            closeMenu()
            backWithinApp(route)
          }}><ChevronLeft aria-hidden="true" size={20} /> <span>Назад</span></button>}
          {route.name === 'section' && route.key === 'deeds' && !route.sub && <a className="sh-tab sh-deeds-dashboard-shortcut" href={href('/s/dashboard')}
            onClick={closeMenu}><Gauge aria-hidden="true" size={20} /> <span>Мой дашборд</span></a>}
          {NAV.map((n) => (
            <a key={n.path} className="sh-tab" href={href(n.path)} onClick={closeMenu} aria-current={n.match(route) ? (route.name === 'section' ? 'location' : 'page') : undefined}>
              <n.icon aria-hidden="true" size={20} />
              <span>{n.label}</span>
            </a>
          ))}
        </nav>
      </>}
    </div>
  )
}
