import { useCallback, useMemo } from 'react'
import { ChevronLeft, WifiOff } from 'lucide-react'
import { href } from '../../lib/router'
import { useOnline } from '../../lib/realtime'
import type { Family } from '../../app/useFamily'
import { ListTab } from './ListTab'
import { CatalogTab } from './CatalogTab'
import { HistoryTab } from './HistoryTab'
import { Tabs } from '../../components/Tabs'
import { useProducts } from './useProducts'
import { useProductActions } from './useActions'
import { CATEGORIES } from './model'

type Tab = 'list' | 'catalog' | 'history'

export function ProductsPage({ family, sub }: { family: Family; sub?: string }) {
  const tab: Tab = sub === 'catalog' || sub === 'history' ? sub : 'list'
  const householdId = family.householdId
  const data = useProducts(householdId)
  const actions = useProductActions(householdId, data)
  const online = useOnline()

  const nameOf = useCallback(
    (id: string | null) => family.members.find((m) => m.userId === id)?.displayName ?? (id === family.me.userId ? family.me.displayName : 'участник'),
    [family],
  )
  // Свои категории из каталога и списка — в выпадающем списке после стандартных.
  const categories = useMemo(() => {
    const set = new Set<string>()
    for (const c of data.catalog) if (c.category) set.add(c.category)
    for (const x of data.active) if (x.category_snapshot) set.add(x.category_snapshot)
    return [...set].filter((c) => !(CATEGORIES as readonly string[]).includes(c)).sort((a, b) => a.localeCompare(b, 'ru'))
  }, [data.catalog, data.active])

  return (
    <div className="sh-page sh-products">
      <a className="sh-back" href={href('/sections')}><ChevronLeft aria-hidden="true" size={20} /> Разделы</a>
      <header className="sh-page-header">
        <h1 className="sh-page-title">Продукты</h1>
        <p className="sh-muted">
          {data.status === 'ready' ? (data.active.length ? `Купить: ${data.active.length}` : 'Всё куплено') : 'Список, каталог и история покупок'}
        </p>
      </header>
      <Tabs
        label="Продукты" current={tab}
        items={[
          { key: 'list', label: 'Список', path: '/s/products', badge: data.active.length || undefined },
          { key: 'catalog', label: 'Каталог', path: '/s/products/catalog' },
          { key: 'history', label: 'История', path: '/s/products/history' },
        ]}
      />
      {!online && (
        <p className="sh-offline" role="status"><WifiOff size={18} aria-hidden="true" /> Нет сети. Показаны последние загруженные данные, изменения не сохранятся.</p>
      )}
      {data.status === 'loading' && <div className="sh-spinner sh-spinner-inline" role="status" aria-label="Загрузка" />}
      {data.status === 'error' && (
        <div className="sh-card sh-state">
          <p>Не удалось загрузить продукты. Проверьте интернет и VPN.</p>
          <button className="sh-btn sh-btn-primary" onClick={() => void data.reload()}>Повторить</button>
        </div>
      )}
      {data.status === 'ready' && tab === 'list' && <ListTab data={data} actions={actions} nameOf={nameOf} categories={categories} />}
      {data.status === 'ready' && tab === 'catalog' && <CatalogTab data={data} actions={actions} categories={categories} householdId={householdId} />}
      {data.status === 'ready' && tab === 'history' && <HistoryTab data={data} actions={actions} householdId={householdId} nameOf={nameOf} />}
    </div>
  )
}
