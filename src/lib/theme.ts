import { useEffect, useMemo, useState } from 'react'
import { readLocal, writeLocal } from './storage'
import { ACCENTS, describeAppearance, type Accent, type ThemeChoice } from './appearance'

const KEY = 'shatrovy-theme'
const ACCENT_KEY = 'shatrovy-accent'
const query = '(prefers-color-scheme: dark)'

export function useTheme() {
  const [choice, setChoice] = useState<ThemeChoice>(() => {
    const v = readLocal(KEY)
    return v === 'light' || v === 'dark' || v === 'warm' ? v : 'system'
  })
  const [accent, setAccent] = useState<Accent>(() => {
    const value = readLocal(ACCENT_KEY)
    return value && Object.prototype.hasOwnProperty.call(ACCENTS, value) ? value as Accent : 'standard'
  })
  const [systemDark, setSystemDark] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const mq = window.matchMedia(query)
    const update = () => setSystemDark(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  useEffect(() => { writeLocal(KEY, choice === 'system' ? null : choice) }, [choice])
  useEffect(() => { writeLocal(ACCENT_KEY, accent === 'standard' ? null : accent) }, [accent])
  const palette = choice === 'system' ? (systemDark ? 'dark' : 'light') : choice
  const appearance = useMemo(() => describeAppearance(palette, accent), [palette, accent])
  return { choice, setChoice, accent, setAccent, appearance }
}
