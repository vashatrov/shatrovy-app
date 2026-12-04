import { useCallback, useState } from 'react'
import { newId } from '../../lib/ids'
import { AppError, toAppError } from '../../lib/errors'
import { useToast } from '../../components/Toast'
import { Sheet } from '../../components/Sheet'
import * as api from './api'
import { canMergeQty, formatQty, normName, type ShoppingItem } from './model'
import type { ProductsData } from './useProducts'

// Что добавляем в список: из каталога, из истории или новый текст.
export interface Candidate {
  name: string
  category: string | null
  quantity: number | null
  unit: string | null
  note: string | null
  catalogId: string | null
  saveToCatalog: boolean
}

interface Dup { candidate: Candidate; existing: ShoppingItem; done?: () => void }

export function useProductActions(householdId: string, data: ProductsData) {
  const toast = useToast()
  const [dup, setDup] = useState<Dup | null>(null)
  const [pending, setPending] = useState<Set<string>>(new Set())

  const mark = (id: string, on: boolean) =>
    setPending((s) => { const n = new Set(s); if (on) n.add(id); else n.delete(id); return n })

  // Добавить без проверки дублей. id создаётся один раз: «Повторить» не создаст вторую строку.
  const addNow = useCallback(async (c: Candidate, id = newId(), newCatalogId = newId()): Promise<boolean> => {
    try {
      const row = await api.addItem({
        id, householdId, catalogId: c.catalogId, name: c.name, category: c.category,
        quantity: c.quantity, unit: c.unit, note: c.note,
        saveToCatalog: c.saveToCatalog && !c.catalogId, newCatalogId,
      })
      data.setActive((prev) => (prev.some((x) => x.id === row.id) ? prev : [row, ...prev]))
      toast({ text: `Добавлено: ${row.name_snapshot}` })
      if (c.saveToCatalog && !c.catalogId) void data.reload()
      return true
    } catch (e) {
      const err = toAppError(e)
      toast({
        tone: 'error', text: err.kind === 'network' ? `Не добавлено: ${c.name}. Нет связи.` : err.message,
        actionLabel: err.kind === 'network' ? 'Повторить' : undefined,
        onAction: () => { void addNow(c, id, newCatalogId) },
      })
      return false
    }
  }, [householdId, data, toast])

  // Добавить с проверкой: тот же продукт уже активен -> явный выбор (D6, №3 §8.1).
  const add = useCallback(async (c: Candidate, done?: () => void): Promise<boolean> => {
    const existing = data.active.find((x) => normName(x.name_snapshot) === normName(c.name))
    if (existing) {
      setDup({ candidate: c, existing, done })
      return false
    }
    const ok = await addNow(c)
    if (ok) done?.()
    return ok
  }, [data.active, addNow])

  const purchase = useCallback(async (item: ShoppingItem) => {
    if (pending.has(item.id)) return
    mark(item.id, true)
    try {
      await api.purchaseItem(item.id)
      data.setActive((prev) => prev.filter((x) => x.id !== item.id))
      toast({
        text: `Куплено: ${item.name_snapshot}`, actionLabel: 'Вернуть', ms: 10000,
        onAction: async () => {
          try {
            const back = await api.undoPurchase(item.id)
            data.setActive((prev) => (prev.some((x) => x.id === back.id) ? prev : [back, ...prev]))
          } catch (e) {
            const err = toAppError(e)
            toast({ tone: 'error', text: err.kind === 'conflict' ? 'Вернуть уже нельзя: прошло больше 2 минут.' : err.message })
          }
        },
      })
    } catch (e) {
      const err = toAppError(e)
      if (err.kind === 'conflict' || err.kind === 'notFound') {
        toast({ text: `${item.name_snapshot}: строку уже убрали на другом устройстве.` })
        void data.reload()
      } else {
        toast({ tone: 'error', text: `Не отмечено: ${item.name_snapshot}. Нет связи.`, actionLabel: 'Повторить', onAction: () => { void purchase(item) } })
      }
    } finally {
      mark(item.id, false)
    }
  }, [pending, data, toast])

  const resolveDup = async (choice: 'merge' | 'separate') => {
    if (!dup) return
    const { candidate, existing, done } = dup
    setDup(null)
    if (choice === 'separate') {
      if (await addNow(candidate)) done?.()
      return
    }
    try {
      const sum = Math.round((Number(existing.quantity) + Number(candidate.quantity)) * 1000) / 1000
      const row = await api.updateItem({
        id: existing.id, version: existing.version, name: existing.name_snapshot, category: existing.category_snapshot,
        quantity: sum, unit: existing.unit, note: existing.note,
      })
      data.setActive((prev) => prev.map((x) => (x.id === row.id ? row : x)))
      toast({ text: `${row.name_snapshot}: теперь ${formatQty(row.quantity, row.unit)}` })
      done?.()
    } catch (e) {
      const err = toAppError(e)
      toast({ tone: 'error', text: err instanceof AppError && err.kind === 'conflict' ? 'Строка изменилась на другом устройстве. Проверьте список и повторите.' : err.message })
      void data.reload()
    }
  }

  const dupDialog = dup && (() => {
    const mergeable = canMergeQty(dup.existing, dup.candidate)
    const noQty = dup.existing.quantity == null || dup.candidate.quantity == null
    const existingQty = formatQty(dup.existing.quantity, dup.existing.unit)
    return (
      <Sheet title="Уже в списке" onClose={() => setDup(null)}>
        <div className="sh-stack">
          <p>
            <strong>{dup.existing.name_snapshot}</strong>{existingQty ? ` (${existingQty})` : ''} уже есть в списке покупок.
          </p>
          {!mergeable && (
            <p className="sh-muted sh-small">
              {noQty ? 'Количество не указано, поэтому складывать не будем.' : 'Единицы разные, поэтому складывать не будем.'}
            </p>
          )}
          <div className="sh-stack sh-gap-2">
            {mergeable && (
              <button className="sh-btn sh-btn-primary sh-full" onClick={() => void resolveDup('merge')}>
                Увеличить количество до {formatQty(Math.round((Number(dup.existing.quantity) + Number(dup.candidate.quantity)) * 1000) / 1000, dup.existing.unit)}
              </button>
            )}
            <button className={'sh-btn sh-full ' + (mergeable ? 'sh-btn-secondary' : 'sh-btn-primary')} onClick={() => void resolveDup('separate')}>
              Добавить отдельной строкой
            </button>
            <button className="sh-btn sh-btn-quiet sh-full" onClick={() => setDup(null)}>
              {mergeable ? 'Отмена' : 'Оставить одну строку'}
            </button>
          </div>
        </div>
      </Sheet>
    )
  })()

  return { add, addNow, purchase, pending, dupDialog }
}
