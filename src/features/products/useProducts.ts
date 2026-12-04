import { useCallback, useEffect, useRef, useState } from 'react'
import { useLiveReload } from '../../lib/realtime'
import { loadActive, loadCatalog } from './api'
import type { CatalogItem, ShoppingItem } from './model'

export interface ProductsData {
  active: ShoppingItem[]
  catalog: CatalogItem[]
  status: 'loading' | 'ready' | 'error'
  reload: () => Promise<void>
  /** Растёт при каждом изменении с сервера: история перечитывается по нему. */
  tick: number
  setActive: (fn: (prev: ShoppingItem[]) => ShoppingItem[]) => void
  setCatalog: (fn: (prev: CatalogItem[]) => CatalogItem[]) => void
}

export function useProducts(householdId: string): ProductsData {
  const [active, setActiveState] = useState<ShoppingItem[]>([])
  const [catalog, setCatalogState] = useState<CatalogItem[]>([])
  const [status, setStatus] = useState<ProductsData['status']>('loading')
  const [tick, setTick] = useState(0)
  const seq = useRef(0)
  const loaded = useRef(false)

  const reload = useCallback(async () => {
    const my = ++seq.current
    try {
      const [a, c] = await Promise.all([loadActive(householdId), loadCatalog(householdId)])
      if (my !== seq.current) return // ответ устарел: пришёл более новый запрос
      setActiveState(a)
      setCatalogState(c)
      setStatus('ready')
      loaded.current = true
      setTick((t) => t + 1)
    } catch {
      if (my !== seq.current) return
      // Уже показанные данные не прячем: при сбое сети список остаётся на экране.
      if (!loaded.current) setStatus('error')
    }
  }, [householdId])

  useEffect(() => { void reload() }, [reload])
  useLiveReload(['shopping_items', 'product_catalog', 'purchase_history'], householdId, () => { void reload() })

  return { active, catalog, status, reload, tick, setActive: setActiveState, setCatalog: setCatalogState }
}
