import { EmptyState } from '../../components/Feedback'

export function SearchPage() {
  return (
    <div className="sh-page">
      <header className="sh-page-header">
        <h1 className="sh-page-title">Поиск</h1>
      </header>
      <EmptyState title="Поиск появится вместе с записями" text="Сначала заработает поиск внутри каждого раздела, общий поиск добавим позже." />
    </div>
  )
}
