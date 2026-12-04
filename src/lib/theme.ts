import { useEffect, useState } from 'react'
import { readLocal, writeLocal } from './storage'

// Тема хранится локально на устройстве (D15).
export type ThemeChoice = 'system' | 'light' | 'dark'
const KEY = 'shatrovy-theme'

function systemDark(): boolean {
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
}

export function useTheme() {
  const [choice, setChoice] = useState<ThemeChoice>(() => {
    const v = readLocal(KEY)
    return v === 'light' || v === 'dark' ? v : 'system'
  })
  const [dark, setDark] = useState(() => (choice === 'system' ? systemDark() : choice === 'dark'))

  useEffect(() => {
    writeLocal(KEY, choice === 'system' ? null : choice)
    if (choice !== 'system') {
      setDark(choice === 'dark')
      return
    }
    setDark(systemDark())
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)')
    const onChange = () => setDark(mq.matches)
    mq?.addEventListener('change', onChange)
    return () => mq?.removeEventListener('change', onChange)
  }, [choice])

  return { choice, setChoice, dark }
}
