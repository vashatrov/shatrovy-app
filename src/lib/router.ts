import { useEffect, useState } from 'react'

// Hash-маршруты: приложение живёт на одной странице Tilda (D2).
// Формат: #/ (первый экран), #/sections (семейный экран), #/search , #/profile , #/appearance , #/s/<sectionKey>[/<вкладка>]
export type Route =
  | { name: 'home' }
  | { name: 'family' }
  | { name: 'search' }
  | { name: 'profile' }
  | { name: 'appearance' }
  | { name: 'section'; key: string; sub?: string }
  | { name: 'notFound'; path: string }

export const isPersonal = (key: string) => ['dashboard', 'deeds', 'health'].includes(key)

export function parseHash(hash: string): Route {
  const path = hash.replace(/^#/, '') || '/'
  if (path === '/') return { name: 'home' }
  if (path === '/sections') return { name: 'family' }
  if (path === '/search') return { name: 'search' }
  if (path === '/profile') return { name: 'profile' }
  if (path === '/appearance') return { name: 'appearance' }
  const m = path.match(/^\/s\/([a-z0-9_]+)(?:\/([a-z0-9_]+))?\/?$/)
  if (m) return m[2] ? { name: 'section', key: m[1], sub: m[2] } : { name: 'section', key: m[1] }
  return { name: 'notFound', path }
}

export function href(path: string): string {
  return '#' + path
}

// Only go back to entries this app has visited. A cold deep link never
// navigates out of the app when the user asks to go back.
const session = Math.random().toString(36)
type Entry = { session: string; depth: number }

function entry(): Entry | undefined {
  const value = window.history.state?.shatrovyRoute
  return value?.session === session ? value : undefined
}

function mark(depth: number) {
  window.history.replaceState({ ...window.history.state, shatrovyRoute: { session, depth } }, '')
}

export function backWithinApp(route: Route) {
  if ((entry()?.depth ?? 0) > 0) { window.history.back(); return }
  if (route.name !== 'home') {
    const oldURL = window.location.href
    window.history.replaceState(window.history.state, '', href(
      route.name !== 'section' ? '/' : route.sub ? '/s/' + route.key : isPersonal(route.key) ? '/' : '/sections'))
    window.dispatchEvent(new HashChangeEvent('hashchange', { oldURL, newURL: window.location.href }))
  }
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash))
  useEffect(() => {
    let depth = entry()?.depth ?? 0
    mark(depth)
    const onChange = (event: HashChangeEvent) => {
      if (event.newURL !== window.location.href) return
      depth = entry()?.depth ?? depth + 1
      mark(depth)
      setRoute(parseHash(window.location.hash))
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}
