import { useEffect, useRef, useState, type ReactNode, type TouchEvent } from 'react'
import { ChevronLeft, ClipboardList, Gauge, HeartPulse, House, LayoutGrid, Menu, Search, UserRound, X } from 'lucide-react'
import { SECTIONS } from '../lib/sections'
import { DESKTOP_LAYOUT } from '../lib/desktop'
import { supabase } from '../lib/supabase'
import { backWithinApp, href, type Route } from '../lib/router'

const NAV = [
  { path: '/', label: 'Разделы', icon: LayoutGrid, match: (r: Route) => r.name === 'home' || r.name === 'section' },
  { path: '/search', label: 'Поиск', icon: Search, match: (r: Route) => r.name === 'search' },
  { path: '/profile', label: 'Профиль', icon: UserRound, match: (r: Route) => r.name === 'profile' },
]

const sharedPrimary = SECTIONS.filter(s => ['products', 'films', 'storage'].includes(s.key))
const sharedOther = SECTIONS.filter(s => !sharedPrimary.includes(s))
const personal = [
  { key: 'dashboard', title: 'Дашборд', icon: Gauge },
  { key: 'deeds', title: 'Дела', icon: ClipboardList },
  { key: 'health', title: 'Здоровье', icon: HeartPulse },
]

export function Shell({ route, householdName, userId, children }: { route: Route; householdName: string; userId: string; children: ReactNode }) {
  const activeKey = route.name === 'section' ? route.key : null
  const [menuOpen, setMenuOpen] = useState(false)
  const [access, setAccess] = useState({ userId: '', journal: false, deeds: false })
  const title = route.name === 'home' ? 'Разделы' : route.name === 'search' ? 'Поиск'
    : route.name === 'profile' ? 'Профиль'
    : personal.find(s => s.key === activeKey)?.title ?? SECTIONS.find(s => s.key === activeKey)?.title ?? 'Раздел'
  const desktopPersonal = access.userId === userId ? personal.filter(s => s.key === 'deeds' ? access.deeds : access.journal) : []
  const mark = document.querySelector<HTMLLinkElement>('link[rel="apple-touch-icon"][sizes="180x180"]')?.href
  useEffect(() => {
    const media = matchMedia(DESKTOP_LAYOUT)
    let serial = 0
    const refresh = () => {
      const current = ++serial
      if (!media.matches) return
      void Promise.all([
        supabase.from('private_dashboards').select('owner_id').eq('owner_id', userId).maybeSingle(),
        supabase.from('private_deeds_pilots').select('owner_id').eq('owner_id', userId).maybeSingle(),
      ]).then(([journal, deeds]) => {
        if (serial === current) setAccess({ userId, journal: journal.data?.owner_id === userId, deeds: deeds.data?.owner_id === userId })
      }).catch(() => { /* Keep private links hidden when access cannot be checked. */ })
    }
    const search = (event: KeyboardEvent) => {
      if (!media.matches || !(event.metaKey || event.ctrlKey) || event.altKey || event.key.toLowerCase() !== 'k' ||
          document.querySelector('#sh-root [aria-modal="true"]')) return
      event.preventDefault()
      window.location.hash = href('/search')
    }
    refresh()
    media.addEventListener('change', refresh)
    document.addEventListener('keydown', search)
    return () => { serial++; media.removeEventListener('change', refresh); document.removeEventListener('keydown', search) }
  }, [userId])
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
      <aside className="sh-sidebar" aria-label="Боковое меню">
        <a className="sh-sidebar-title" href={href('/')} aria-label="Shatrovs: главная">
          {mark && <img className="sh-sidebar-mark" src={mark} alt="" width={32} height={32} />} Shatrovs
        </a>
        <nav className="sh-sidebar-links">
          <a className="sh-side-link" href={href('/')} aria-current={route.name === 'home' ? 'page' : undefined}>
            <House aria-hidden="true" size={18} /> <span>Разделы</span>
          </a>
          {desktopPersonal.length > 0 && <div className="sh-side-label">Личное</div>}
          {desktopPersonal.map(s => (
            <a key={s.key} className="sh-side-link" href={href('/s/' + s.key)} aria-label={'Раздел: ' + s.title}
              aria-current={activeKey === s.key ? 'page' : undefined}><s.icon aria-hidden="true" size={18} /> {s.title}</a>
          ))}
          <div className="sh-side-label">Семья</div>
          {sharedPrimary.map(s => (
            <a key={s.key} className="sh-side-link" href={href('/s/' + s.key)} aria-label={'Раздел: ' + s.title}
              aria-current={activeKey === s.key ? 'page' : undefined}><s.icon aria-hidden="true" size={18} /> {s.title}</a>
          ))}
          <details className="sh-side-more" open={sharedOther.some(s => s.key === activeKey) || undefined}>
            <summary className="sh-side-link">Все разделы</summary>
            {sharedOther.map(s => (
              <a key={s.key} className="sh-side-link" href={href('/s/' + s.key)} aria-current={activeKey === s.key ? 'page' : undefined}>
                <s.icon aria-hidden="true" size={18} /> {s.title}
              </a>
            ))}
          </details>
        </nav>
        <a className="sh-side-link sh-desktop-profile" href={href('/profile')} aria-current={route.name === 'profile' ? 'page' : undefined}>
          <UserRound aria-hidden="true" size={18} /> Профиль
        </a>
      </aside>
      <header className="sh-desktop-toolbar">
        <div className="sh-desktop-path"><span>{householdName}</span><span aria-hidden="true">/</span><strong>{title}</strong></div>
        <a className="sh-btn sh-btn-secondary" href={href('/search')} aria-label="Поиск по приложению">
          <Search size={16} aria-hidden="true" /> Поиск <kbd>⌘K</kbd>
        </a>
      </header>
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
