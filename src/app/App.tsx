import { Component, lazy, Suspense, useEffect, useLayoutEffect, useState, type ReactNode } from 'react'
import { useFamily, type Family } from './useFamily'
import { useRoute, type Route } from '../lib/router'
import { usePersonalAccess } from '../lib/access'
import { useTheme } from '../lib/theme'
import { applyAppearance } from '../lib/appearance'
import type { Recovery } from '../lib/recovery'
import { LoginPage } from '../features/auth/LoginPage'
import { NewPasswordPage } from '../features/auth/NewPasswordPage'
import { FullError, FullLoading, NoAccess, type LoadingLayout } from '../components/Feedback'
import { Shell } from '../components/Shell'
import { HomePage } from '../features/home/HomePage'
import { SectionPage } from '../features/section/SectionPage'
import { NotFoundPage } from '../features/section/NotFoundPage'
import { SearchPage } from '../features/search/SearchPage'
import { ToastProvider } from '../components/Toast'
import { ProfilePage } from '../features/profile/ProfilePage'
import { AppearancePage } from '../features/profile/AppearancePage'

const Pilot = lazy(() => import('../features/deeds/Pilot').then(module => ({ default: module.Pilot })))

const DashboardPage = lazy(() => import('../features/dashboard/DashboardPage').then(module => ({ default: module.DashboardPage })))

const HealthPage = lazy(() => import('../features/health/HealthPage').then(module => ({ default: module.HealthPage })))

const ProductsPage = lazy(() => import('../features/products/ProductsPage').then(module => ({ default: module.ProductsPage })))

const StoragePage = lazy(() => import('../features/storage/StoragePage').then(module => ({ default: module.StoragePage })))

const FilmsPage = lazy(() => import('../features/films/FilmsPage').then(module => ({ default: module.FilmsPage })))

export function App({ root, initialRecovery }: { root: HTMLElement; initialRecovery: Recovery | null }) {
  const [recovery, setRecovery] = useState(initialRecovery)
  const { state, retry } = useFamily()
  const route = useRoute()
  const theme = useTheme()
  const layout: LoadingLayout = 
    route.name === 'section' && route.key === 'deeds' ? 'board' :
    route.name === 'section' && (route.key === 'health' || route.key === 'dashboard') ? route.key : 'list'

  useLayoutEffect(() => {
    applyAppearance(root, theme.appearance)
    const page = root.ownerDocument.documentElement
    page.style.setProperty('--sh-safe-canvas', theme.appearance.colors.bg)
    return () => { page.style.removeProperty('--sh-safe-canvas') }
  }, [root, theme.appearance])

  // При смене экрана прокрутка к началу.
  useEffect(() => {
    root.querySelector('.sh-main')?.scrollTo?.(0, 0)
  }, [root, route])

  if (recovery?.status === 'ready') {
    return <NewPasswordPage accessToken={recovery.accessToken} refreshToken={recovery.refreshToken}
      onDone={() => setRecovery(null)} onExpired={() => setRecovery({ status: 'failed' })} />
  }
  if (state.status === 'loading') return <FullLoading layout={layout} boot />
  if (state.status === 'signedOut') return <LoginPage resetExpired={recovery?.status === 'failed'} />
  if (state.status === 'error') return <FullError message={state.message} onRetry={() => void retry()} />
  if (state.status === 'noAccess') return <NoAccess email={state.email} />

  return <FamilyApp key={state.family.me.userId} family={state.family} route={route} theme={theme} layout={layout} />
}

function FamilyApp({ family, route, theme, layout }: {
  family: Family; route: Route; theme: ReturnType<typeof useTheme>; layout: LoadingLayout
}) {
  const access = usePersonalAccess(family.me.userId)
  const dashboard = <DashboardPage userId={family.me.userId} name={family.me.displayName} appearance={theme.appearance}
    view={route.name === 'section' && route.sub === 'stats' ? 'stats' : 'day'} />
  let page
  switch (route.name) {
    case 'home':
      page = !access.ready ? <FullLoading layout="list" /> : access.journal ? dashboard : <HomePage family={family} access={access} />
      break
    case 'family': page = <HomePage family={family} access={access} />; break
    case 'search': page = <SearchPage />; break
    case 'profile': page = <ProfilePage family={family} />; break
    case 'appearance': page = <AppearancePage theme={theme.choice} onTheme={theme.setChoice} appearance={theme.appearance.palette} accent={theme.accent} onAccent={theme.setAccent} />; break
    case 'section':
      if (route.key === 'dashboard' && (!route.sub || route.sub === 'stats')) {
        page = dashboard
      } else if (route.key === 'health' && (!route.sub || ['food', 'weight', 'sleep', 'run'].includes(route.sub))) {
        page = <HealthPage key={family.me.userId} userId={family.me.userId} journal={route.sub} appearance={theme.appearance} />
      } else if (route.key === 'deeds' && (!route.sub || route.sub === 'goals' || /^card_[1-9]\d{0,15}$/.test(route.sub))) {
        const goals = route.sub === 'goals'
        const target = route.sub && !goals ? Number(route.sub.slice(5)) : undefined
        page = target !== undefined && !Number.isSafeInteger(target) ? <NotFoundPage /> :
          <Pilot key={family.me.userId + ':' + (goals ? 'goals' : target ?? '')} userId={family.me.userId} appearance={theme.appearance} mode="deeds" targetTask={target} goals={goals} />
      } else if (route.key === 'products') {
        page = <ProductsPage family={family} sub={route.sub} />
      } else if (route.key === 'storage' && (!route.sub || route.sub === 'places' || route.sub === 'moves' || route.sub === 'archive')) {
        page = <StoragePage key={family.householdId + family.me.userId} family={family} sub={route.sub} />
      } else if (route.key === 'films' && (!route.sub || route.sub === 'watched' || route.sub === 'archive')) {
        page = <FilmsPage key={family.householdId + family.me.userId} family={family} sub={route.sub} />
      } else {
        page = route.sub ? <NotFoundPage /> : <SectionPage sectionKey={route.key} />
      }
      break
    default: page = <NotFoundPage />
  }
  return (
    <ToastProvider>
      <Shell route={route} name={family.me.displayName} access={access}>
        <SectionLoadBoundary routeKey={route.name === 'section' ? route.key : route.name}>
          <Suspense fallback={<FullLoading layout={layout} />}>{page}</Suspense>
        </SectionLoadBoundary>
      </Shell>
    </ToastProvider>
  )
}


// A tab kept open across a deployment can reference an old chunk. Never reload
// automatically (the user may have pending work in a different section).
class SectionLoadBoundary extends Component<{ children: ReactNode; routeKey: string }, { failed: boolean; routeKey: string }> {
  state = { failed: false, routeKey: this.props.routeKey }
  static getDerivedStateFromProps(props: { routeKey: string }, state: { routeKey: string }) {
    return props.routeKey !== state.routeKey ? { routeKey: props.routeKey, failed: false } : null
  }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    if (!this.state.failed) return this.props.children
    return <div className="sh-center">
      <div className="sh-card sh-state">
        <h1 className="sh-section-title">Раздел не открылся</h1>
        <p className="sh-muted">Проверь интернет или обнови приложение до последней версии.</p>
        <button className="sh-btn sh-btn-primary" onClick={() => window.location.reload()}>Обновить</button>
      </div>
    </div>
  }
}
