import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronRight, Film, Package, ShoppingBasket, type LucideIcon } from 'lucide-react'
import type { Family } from '../../app/useFamily'
import { useLiveReload } from '../../lib/realtime'
import { href } from '../../lib/router'
import { loadFilms, todayInMoscow } from '../films/api'
import { loadStorage } from '../storage/api'
import { useProducts } from '../products/useProducts'

type Count = number | 'error' | undefined

/** Счётчик раздела: сбой сети не стирает уже показанное число. */
function useCount(tables: string[], householdId: string, load: () => Promise<number>): Count {
  const [count, setCount] = useState<Count>()
  const request = useRef(0)
  const reload = useCallback(async () => {
    const mine = ++request.current
    try {
      const next = await load()
      if (mine === request.current) setCount(next)
    } catch {
      if (mine === request.current) setCount((old) => typeof old === 'number' ? old : 'error')
    }
  }, [load])
  useEffect(() => { void reload() }, [reload])
  useLiveReload(tables, householdId, () => { void reload() })
  return count
}

function Entry({ path, title, icon: Icon, label, empty, count }: {
  path: string; title: string; icon: LucideIcon; label: string; empty: string; count: Count
}) {
  const status = count === undefined ? 'Загружаю…' : count === 'error' ? 'Не удалось загрузить' : count === 0 ? empty : `${label}: ${count}`
  return (
    <li>
      <a className="sh-entry" href={href(path)}>
        <span className="sh-entry-icon"><Icon size={21} strokeWidth={1.9} aria-hidden="true" /></span>
        <span className="sh-entry-text"><strong>{title}</strong> <span>{status}</span></span>
        <ChevronRight size={18} aria-hidden="true" />
      </a>
    </li>
  )
}

export function FamilyEntries({ family }: { family: Family }) {
  const { householdId } = family
  const products = useProducts(householdId)
  const films = useCount(['entries'], householdId, useCallback(async () => (await loadFilms(householdId, todayInMoscow())).films
    .filter((film) => !film.archived_at && film.payload.status === 'watchlist').length, [householdId]))
  const items = useCount(['storage_items'], householdId, useCallback(async () => (await loadStorage(householdId)).items
    .filter((item) => !item.archived_at).length, [householdId]))
  return (
    <ul role="list" className="sh-entries">
      <Entry path="/s/products" title="Продукты" icon={ShoppingBasket} label="Купить" empty="Всё куплено"
        count={products.status === 'ready' ? products.active.length : products.status === 'error' ? 'error' : undefined} />
      <Entry path="/s/films" title="Фильмы" icon={Film} label="В планах" empty="Список пока пуст" count={films} />
      <Entry path="/s/storage" title="Хранение" icon={Package} label="Вещей" empty="Пока пусто" count={items} />
    </ul>
  )
}
