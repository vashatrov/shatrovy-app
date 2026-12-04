import { useEffect, useState } from 'react'

// Hash-маршруты: приложение живёт на одной странице Tilda (D2).
// Формат: #/ , #/search , #/sections , #/profile , #/s/<sectionKey>[/<вкладка>]
export type Route =
  | { name: 'home' }
  | { name: 'search' }
  | { name: 'sections' }
  | { name: 'profile' }
  | { name: 'section'; key: string; sub?: string }
  | { name: 'notFound'; path: string }

export function parseHash(hash: string): Route {
  const path = hash.replace(/^#/, '') || '/'
  if (path === '/' || path === '') return { name: 'home' }
  if (path === '/search') return { name: 'search' }
  if (path === '/sections') return { name: 'sections' }
  if (path === '/profile') return { name: 'profile' }
  const m = path.match(/^\/s\/([a-z0-9_]+)(?:\/([a-z0-9_]+))?\/?$/)
  if (m) return m[2] ? { name: 'section', key: m[1], sub: m[2] } : { name: 'section', key: m[1] }
  return { name: 'notFound', path }
}

export function href(path: string): string {
  return '#' + path
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash))
  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}
