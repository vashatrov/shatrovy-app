import { supabase } from '../lib/supabase'

export function FullLoading() {
  return (
    <div className="sh-center" aria-busy="true">
      <div className="sh-spinner" role="status" aria-label="Загрузка" />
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
