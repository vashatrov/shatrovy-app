import { useEffect, useRef, type ReactNode, type TouchEvent } from 'react'
import { ClipboardList, Gauge, HeartPulse, House, LayoutGrid, ListChecks, Search, UserRound } from 'lucide-react'
import { SECTIONS } from '../lib/sections'
import { DESKTOP_LAYOUT } from '../lib/desktop'
import type { PersonalAccess } from '../lib/access'
import { backWithinApp, href, isPersonal, type Route } from '../lib/router'

const sharedPrimary = SECTIONS.filter(s => ['products', 'films', 'storage'].includes(s.key))
const sharedOther = SECTIONS.filter(s => !sharedPrimary.includes(s))
const personal = [
  { key: 'dashboard', title: 'Дашборд', icon: Gauge },
  { key: 'deeds', title: 'Дела', icon: ClipboardList },
  { key: 'health', title: 'Здоровье', icon: HeartPulse },
]

type NavItem = { path: string; label: string; icon: typeof House; active: boolean }

// Нижнее меню телефона: у владельца дашборда личные разделы и «Семья», у остальных семейные.
function mobileNav(route: Route, access: PersonalAccess): NavItem[] {
  const key = route.name === 'section' ? route.key : ''
  const section = (name: string, label: string, icon: typeof House) => ({ path: '/s/' + name, label, icon, active: key === name })
  if (access.journal) return [
    { path: '/', label: 'Мой день', icon: House, active: route.name === 'home' || key === 'dashboard' },
    ...(access.deeds ? [section('deeds', 'Дела', ListChecks)] : []),
    section('health', 'Здоровье', HeartPulse),
    { path: '/sections', label: 'Семья', icon: LayoutGrid, active: route.name === 'family' || (key !== '' && !isPersonal(key)) },
  ]
  const own = sharedPrimary.map(s => section(s.key, s.title, s.icon))
  return [
    { path: '/', label: 'Главная', icon: House, active: route.name === 'home' || route.name === 'family' || (key !== '' && !own.some(item => item.active)) },
    ...own,
  ]
}

export function Shell({ route, householdName, access, children }: { route: Route; householdName: string; access: PersonalAccess; children: ReactNode }) {
  const activeKey = route.name === 'section' ? route.key : route.name === 'home' && access.journal ? 'dashboard' : null
  const familyTitle = access.journal ? 'Семья' : 'Главная'
  const title = route.name === 'family' || (route.name === 'home' && !access.journal) ? familyTitle : route.name === 'search' ? 'Поиск'
    : route.name === 'profile' ? 'Профиль'
    : personal.find(s => s.key === activeKey)?.title ?? SECTIONS.find(s => s.key === activeKey)?.title ?? 'Раздел'
  const desktopPersonal = personal.filter(s => s.key === 'deeds' ? access.deeds : access.journal)
  const mark = document.querySelector<HTMLLinkElement>('link[rel="apple-touch-icon"][sizes="180x180"]')?.href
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
        <a className="sh-sidebar-title" href={href('/')} aria-label="Shatrovs: главная">
          {mark && <img className="sh-sidebar-mark" src={mark} alt="" width={32} height={32} />} Shatrovs
        </a>
        <nav className="sh-sidebar-links">
          <a className="sh-side-link" href={href(access.journal ? '/sections' : '/')} aria-current={title === familyTitle ? 'page' : undefined}>
            <House aria-hidden="true" size={18} /> <span>{familyTitle}</span>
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
      <main className="sh-main">{children}</main>
      {route.name !== 'home' && <div className="sh-swipe-edge" aria-hidden="true"
        onTouchStart={trackEdge} onTouchEnd={finishEdge} onTouchCancel={() => { touch.current = null }} />}
      <nav className="sh-bottom-nav" aria-label="Навигация">
        {access.ready && mobileNav(route, access).map(item => (
          <a key={item.path} href={href(item.path)} aria-current={item.active ? 'page' : undefined}>
            <item.icon aria-hidden="true" size={20} /> <span>{item.label}</span>
          </a>
        ))}
      </nav>
    </div>
  )
}
