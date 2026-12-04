import { href } from '../../lib/router'

export function NotFoundPage() {
  return (
    <div className="sh-page">
      <div className="sh-empty">
        <h1 className="sh-section-title">Такой страницы нет</h1>
        <p className="sh-muted">Возможно, ссылка устарела.</p>
        <a className="sh-btn sh-btn-secondary" href={href('/')}>На главную</a>
      </div>
    </div>
  )
}
