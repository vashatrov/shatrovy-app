import { ChevronLeft } from 'lucide-react'
import { findSection } from '../../lib/sections'
import { href } from '../../lib/router'
import { EmptyState } from '../../components/Feedback'
import { NotFoundPage } from './NotFoundPage'

export function SectionPage({ sectionKey }: { sectionKey: string }) {
  const section = findSection(sectionKey)
  if (!section) return <NotFoundPage />
  return (
    <div className="sh-page">
      <a className="sh-back" href={href('/sections')}><ChevronLeft aria-hidden="true" size={20} /> Разделы</a>
      <header className="sh-page-header">
        <h1 className="sh-page-title">{section.title}</h1>
        <p className="sh-muted">{section.hint}</p>
      </header>
      <EmptyState title="Раздел скоро появится" text="Сейчас готова оболочка приложения. Записи в этом разделе добавим на следующих этапах." />
    </div>
  )
}
