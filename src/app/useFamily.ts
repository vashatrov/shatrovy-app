import { useCallback, useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'

export interface Family {
  householdId: string
  householdName: string
  me: { userId: string; email: string; displayName: string }
  members: { userId: string; displayName: string }[]
}

export type FamilyState =
  | { status: 'loading' }
  | { status: 'signedOut' }
  | { status: 'noAccess'; email: string }
  | { status: 'error'; message: string }
  | { status: 'ready'; family: Family }

async function loadFamily(session: Session): Promise<FamilyState> {
  const userId = session.user.id
  const email = session.user.email ?? ''
  const { data: households, error: hErr } = await supabase
    .from('households')
    .select('id, name')
    .limit(1)
  if (hErr) return { status: 'error', message: 'Не удалось загрузить данные. Проверьте интернет и VPN.' }
  if (!households || households.length === 0) return { status: 'noAccess', email }
  const household = households[0]
  const { data: members, error: mErr } = await supabase
    .from('household_members')
    .select('user_id, revoked_at')
    .eq('household_id', household.id)
  const { data: profiles, error: pErr } = await supabase
    .from('profiles')
    .select('user_id, display_name')
  if (mErr || pErr) return { status: 'error', message: 'Не удалось загрузить участников.' }
  const nameOf = (id: string) =>
    profiles?.find((p) => p.user_id === id)?.display_name ?? 'Участник'
  return {
    status: 'ready',
    family: {
      householdId: household.id,
      householdName: household.name,
      me: { userId, email, displayName: nameOf(userId) },
      members: (members ?? [])
        .filter((m) => m.revoked_at === null)
        .map((m) => ({ userId: m.user_id, displayName: nameOf(m.user_id) })),
    },
  }
}

export function useFamily() {
  const [state, setState] = useState<FamilyState>({ status: 'loading' })

  const refresh = useCallback(async (session: Session | null) => {
    if (!session) {
      setState({ status: 'signedOut' })
      return
    }
    setState({ status: 'loading' })
    try {
      setState(await loadFamily(session))
    } catch {
      setState({ status: 'error', message: 'Нет связи с сервером. Проверьте интернет и VPN.' })
    }
  }, [])

  useEffect(() => {
    let active = true
    supabase.auth.getSession().then(({ data }) => {
      if (active) void refresh(data.session)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' || event === 'SIGNED_OUT' || event === 'USER_UPDATED') {
        // Не вызывать запросы Supabase синхронно внутри колбэка (рекомендация SDK).
        setTimeout(() => { if (active) void refresh(session) }, 0)
      }
    })
    return () => {
      active = false
      sub.subscription.unsubscribe()
    }
  }, [refresh])

  const retry = useCallback(async () => {
    const { data } = await supabase.auth.getSession()
    await refresh(data.session)
  }, [refresh])

  return { state, retry }
}
