import { supabase } from '../lib/supabase'
import stamp from '../assets/startup-stamp.webp?inline'
import paper from '../assets/startup-paper.webp?inline'

export type LoadingLayout = 'tiles' | 'list' | 'board' | 'health' | 'dashboard'

export function FullLoading({ layout = 'list', boot = false }: { layout?: LoadingLayout; boot?: boolean }) {
  if (boot) {
    return (
      <div className="sh-launch" role="status" aria-busy="true" aria-label="Загрузка Shatrovs"
        style={{ backgroundImage: `url("${paper}")` }}>
        <img src={stamp} alt="" width={124} height={124} />
      </div>
    )
  }
  const count = layout === 'tiles' ? 6 : layout === 'board' ? 3 : 4
  return (
    <div className="sh-skeleton" data-layout={layout}
      aria-busy="true" role="status" aria-label="Загрузка">
      <div className="sh-skeleton-heading" aria-hidden="true" />
      {layout !== 'tiles' && <div className="sh-skeleton-controls" aria-hidden="true"><i /><i /><i /></div>}
      <div className="sh-skeleton-grid" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => <div className="sh-skeleton-card" key={i}>
          <i /><i />{layout === 'board' && <><i /><i /></>}
        </div>)}
      </div>
    </div>
  )
}

export function FullError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="sh-center">
      <div className="sh-card sh-state">
        <h1 className="sh-section-title">Не получилось</h1>
        <p className="sh-muted">{message}</p>
        <div className="sh-row">
          <button className="sh-btn sh-btn-primary" onClick={onRetry}>Повторить</button>
          <button className="sh-btn sh-btn-quiet" onClick={() => void supabase.auth.signOut()}>Выйти</button>
        </div>
      </div>
    </div>
  )
}

export function NoAccess({ email }: { email: string }) {
  return (
    <div className="sh-center">
      <div className="sh-card sh-state">
        <h1 className="sh-section-title">Пространство не подключено</h1>
        <p className="sh-muted">
          Аккаунт {email} пока не подключён к семейному пространству. Попросите Владимира добавить его.
        </p>
        <button className="sh-btn sh-btn-secondary" onClick={() => void supabase.auth.signOut()}>Выйти</button>
      </div>
    </div>
  )
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="sh-empty">
      <h2 className="sh-card-title">{title}</h2>
      <p className="sh-muted">{text}</p>
    </div>
  )
}
