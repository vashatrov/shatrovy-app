import { useCallback, useEffect, useRef, useState } from 'react'
import { useLiveReload } from '../../lib/realtime'
import { loadActive, loadCatalog, loadPurchased } from './api'
import type { CatalogItem, ShoppingItem } from './model'

export interface ProductsData {
  active: ShoppingItem[]
  purchased: ShoppingItem[]
  catalog: CatalogItem[]
  status: 'loading' | 'ready' | 'error'
  reload: () => Promise<void>
  /** Растёт при каждом изменении с сервера: история перечитывается по нему. */
  tick: number
  setActive: (fn: (prev: ShoppingItem[]) => ShoppingItem[]) => void
  setPurchased: (fn: (prev: ShoppingItem[]) => ShoppingItem[]) => void
  setCatalog: (fn: (prev: CatalogItem[]) => CatalogItem[]) => void
}

export function useProducts(householdId: string): ProductsData {
  const [active, setActiveState] = useState<ShoppingItem[]>([])
  const [purchased, setPurchased] = useState<ShoppingItem[]>([])
  const [catalog, setCatalogState] = useState<CatalogItem[]>([])
  const [status, setStatus] = useState<ProductsData['status']>('loading')
  const [tick, setTick] = useState(0)
  const seq = useRef(0)
  const loaded = useRef(false)

  const reload = useCallback(async () => {
    const my = ++seq.current
    try {
      const [a, p, c] = await Promise.all([loadActive(householdId), loadPurchased(householdId), loadCatalog(householdId)])
      if (my !== seq.current) return // ответ устарел: пришёл более новый запрос
      setActiveState(a)
      setPurchased(p)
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

  return { active, purchased, catalog, status, reload, tick, setActive: setActiveState, setPurchased, setCatalog: setCatalogState }
}
