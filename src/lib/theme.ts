import { useEffect, useMemo, useState } from 'react'
import { readLocal, writeLocal } from './storage'
import { describeAppearance, resolveAccent, resolveTheme, type Accent, type ThemeChoice } from './appearance'

const KEY = 'shatrovy-theme'
const ACCENT_KEY = 'shatrovy-accent'
const query = '(prefers-color-scheme: dark)'

export function useTheme() {
  const [choice, setChoice] = useState<ThemeChoice>(() => resolveTheme(readLocal(KEY)))
  const [accent, setAccent] = useState<Accent>(() => resolveAccent(readLocal(ACCENT_KEY)))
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
