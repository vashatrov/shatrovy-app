import { useEffect } from 'react'
import { useFamily } from './useFamily'
import { useRoute } from '../lib/router'
import { useTheme } from '../lib/theme'
import { LoginPage } from '../features/auth/LoginPage'
import { FullError, FullLoading, NoAccess } from '../components/Feedback'
import { Shell } from '../components/Shell'
import { Pilot } from '../features/deeds/Pilot'
import { DashboardPage } from '../features/dashboard/DashboardPage'
import { HealthPage } from '../features/health/HealthPage'
import { HomePage } from '../features/home/HomePage'
import { SectionPage } from '../features/section/SectionPage'
import { NotFoundPage } from '../features/section/NotFoundPage'
import { SearchPage } from '../features/search/SearchPage'
import { ProductsPage } from '../features/products/ProductsPage'
import { StoragePage } from '../features/storage/StoragePage'
import { FilmsPage } from '../features/films/FilmsPage'
import { ToastProvider } from '../components/Toast'
import { ProfilePage } from '../features/profile/ProfilePage'

export function App({ root }: { root: HTMLElement }) {
  const { state, retry } = useFamily()
  const route = useRoute()
  const theme = useTheme()

  useEffect(() => {
    root.dataset.theme = theme.dark ? 'dark' : 'light'
  }, [root, theme.dark])

  // При смене экрана прокрутка к началу.
  useEffect(() => {
    root.querySelector('.sh-main')?.scrollTo?.(0, 0)
  }, [root, route])

  if (state.status === 'loading') return <FullLoading />
  if (state.status === 'signedOut') return <LoginPage />
  if (state.status === 'error') return <FullError message={state.message} onRetry={() => void retry()} />
  if (state.status === 'noAccess') return <NoAccess email={state.email} />

  const { family } = state
  let page
  switch (route.name) {
    case 'home': page = <HomePage householdName={family.householdName} myName={family.me.displayName} userId={family.me.userId} />; break
    case 'search': page = <SearchPage />; break
    case 'profile': page = <ProfilePage family={family} theme={theme.choice} onTheme={theme.setChoice} />; break
    case 'section':
      if (route.key === 'dashboard' && !route.sub) {
        page = <DashboardPage key={family.me.userId} userId={family.me.userId} name={family.me.displayName} dark={theme.dark} />
      } else if (route.key === 'health' && !route.sub) {
        page = <HealthPage key={family.me.userId} userId={family.me.userId} />
      } else if (route.key === 'deeds' && !route.sub) {
        page = <Pilot key={family.me.userId} userId={family.me.userId} dark={theme.dark} mode="deeds" />
      } else if (route.key === 'products') {
        page = <ProductsPage family={family} sub={route.sub} />
      } else if (route.key === 'storage' && (!route.sub || route.sub === 'places' || route.sub === 'archive')) {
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
      <Shell route={route} householdName={family.householdName}>{page}</Shell>
    </ToastProvider>
  )
}
