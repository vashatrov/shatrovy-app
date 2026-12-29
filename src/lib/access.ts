import { useEffect, useState } from 'react'
import { supabase } from './supabase'

export interface PersonalAccess {
  ready: boolean
  /** «Мой день» и «Здоровье». */
  journal: boolean
  deeds: boolean
}

const tables = { journal: 'private_dashboards', deeds: 'private_deeds_pilots' } as const
type Kind = keyof typeof tables

// Личные разделы открыты только владельцу строки (RLS). Пока доступ не известен,
// ничего личного не показываем; при сбое проверяем снова, когда вернётся сеть.
// Первый экран зависит только от journal: «Дела» его не задерживают.
export function usePersonalAccess(userId: string): PersonalAccess {
  const [access, setAccess] = useState<{ userId: string } & Partial<Record<Kind, boolean>>>({ userId })
  useEffect(() => {
    let active = true
    const known = new Set<Kind>()
    const check = async (kind: Kind) => {
      if (known.has(kind)) return
      const { data, error } = await supabase.from(tables[kind]).select('owner_id').eq('owner_id', userId).maybeSingle()
      if (!active || known.has(kind)) return
      if (!error) known.add(kind)
      setAccess((old) => ({ ...(old.userId === userId ? old : {}), userId, [kind]: data?.owner_id === userId }))
    }
    const checkAll = () => { void check('journal'); void check('deeds') }
    const refresh = () => { if (document.visibilityState === 'visible') checkAll() }
    checkAll()
    window.addEventListener('online', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      active = false
      window.removeEventListener('online', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [userId])
  const mine = access.userId === userId
  return { ready: mine && access.journal !== undefined, journal: mine && access.journal === true, deeds: mine && access.deeds === true }
}
