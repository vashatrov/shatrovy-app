import { useCallback, useEffect, useRef, useState } from 'react'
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
  | { status: 'error'; message: string; retryable?: boolean }
  | { status: 'ready'; family: Family }

function isTemporary(status: number) {
  return status === 0 || status === 408 || status === 429 || status >= 500
}

async function loadFamily(session: Session): Promise<FamilyState> {
  const userId = session.user.id
  const email = session.user.email ?? ''
  const { data: households, error: hErr, status: hStatus } = await supabase
    .from('households')
    .select('id, name')
    .limit(1)
  if (hErr) return {
    status: 'error', message: 'Не удалось загрузить данные. Проверьте интернет и VPN.', retryable: isTemporary(hStatus),
  }
  if (!households || households.length === 0) return { status: 'noAccess', email }
  const household = households[0]
  const [membership, profile] = await Promise.all([
    supabase.from('household_members').select('user_id, revoked_at').eq('household_id', household.id),
    supabase.from('profiles').select('user_id, display_name'),
  ])
  if (membership.error || profile.error) return {
    status: 'error', message: 'Не удалось загрузить участников.',
    retryable: (!membership.error || isTemporary(membership.status)) && (!profile.error || isTemporary(profile.status)),
  }
  const members = membership.data
  const profiles = profile.data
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
  const current = useRef<FamilyState>(state)
  const generation = useRef(0)
  const pendingUser = useRef<string | null>(null)

  const update = useCallback((next: FamilyState) => {
    current.current = next
    setState(next)
  }, [])

  const refresh = useCallback(async (session: Session | null, force = false) => {
    if (!session) {
      ++generation.current
      pendingUser.current = null
      update({ status: 'signedOut' })
      return
    }

    const userId = session.user.id
    if (!force && pendingUser.current === userId) return
    const request = ++generation.current
    pendingUser.current = userId
    const previous = current.current
    // Supabase can emit SIGNED_IN for the current account upon tab visibility.
    // Keep that account's screen mounted; never keep it on sign-out or account switch.
    const background = previous.status === 'ready' && previous.family.me.userId === userId
    if (!background) update({ status: 'loading' })

    // Start SDK queries only after the auth callback has returned.
    await new Promise<void>(resolve => setTimeout(resolve, 0))
    if (request !== generation.current) return
    let next: FamilyState
    try {
      next = await loadFamily(session)
    } catch {
      next = { status: 'error', message: 'Нет связи с сервером. Проверьте интернет и VPN.', retryable: true }
    }
    if (request !== generation.current) return
    pendingUser.current = null
    if (background && next.status === 'error' && next.retryable) return
    update(next)
  }, [update])

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'INITIAL_SESSION' || event === 'SIGNED_IN' || event === 'SIGNED_OUT' || event === 'USER_UPDATED') {
        void refresh(session, event === 'USER_UPDATED')
      }
    })
    return () => {
      ++generation.current
      pendingUser.current = null
      sub.subscription.unsubscribe()
    }
  }, [refresh])

  const retry = useCallback(async () => {
    const request = generation.current
    const { data } = await supabase.auth.getSession()
    if (request === generation.current) await refresh(data.session, true)
  }, [refresh])

  return { state, retry }
}
