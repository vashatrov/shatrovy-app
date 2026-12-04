import { useEffect, useRef, useState } from 'react'
import { supabase } from './supabase'

// Обновление у второго участника (№2 §15): событие Realtime только сигнал,
// данные перечитываются обычным запросом под RLS. Также перечитываем
// при возврате в приложение и при восстановлении сети.
export function useLiveReload(tables: string[], householdId: string, reload: () => void) {
  const reloadRef = useRef(reload)
  reloadRef.current = reload
  const key = tables.join(',')

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    const schedule = () => {
      clearTimeout(timer)
      timer = setTimeout(() => reloadRef.current(), 250)
    }
    let channel = supabase.channel(`sh-${key}-${householdId}`)
    for (const table of key.split(',')) {
      channel = channel.on(
        'postgres_changes',
        { event: '*', schema: 'public', table, filter: `household_id=eq.${householdId}` },
        schedule,
      )
    }
    channel.subscribe((status) => {
      if (status === 'SUBSCRIBED') schedule()
    })
    const onVisible = () => { if (document.visibilityState === 'visible') schedule() }
    document.addEventListener('visibilitychange', onVisible)
    window.addEventListener('online', schedule)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', onVisible)
      window.removeEventListener('online', schedule)
      void supabase.removeChannel(channel)
    }
  }, [key, householdId])
}

export function useOnline(): boolean {
  const [online, setOnline] = useState(() => navigator.onLine !== false)
  useEffect(() => {
    const up = () => setOnline(true)
    const down = () => setOnline(false)
    window.addEventListener('online', up)
    window.addEventListener('offline', down)
    return () => { window.removeEventListener('online', up); window.removeEventListener('offline', down) }
  }, [setOnline])
  return online
}

