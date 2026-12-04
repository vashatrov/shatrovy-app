import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import { APP_VERSION } from '../../lib/config'
import type { Family } from '../../app/useFamily'
import type { ThemeChoice } from '../../lib/theme'

const THEMES: { value: ThemeChoice; label: string }[] = [
  { value: 'system', label: 'Системная' },
  { value: 'light', label: 'Светлая' },
  { value: 'dark', label: 'Тёмная' },
]

export function ProfilePage({ family, theme, onTheme }: { family: Family; theme: ThemeChoice; onTheme: (t: ThemeChoice) => void }) {
  const [busy, setBusy] = useState(false)
    return (
    <div className="sh-page">
      <header className="sh-page-header">
        <h1 className="sh-page-title">Профиль</h1>
      </header>
      <section className="sh-card sh-stack">
        <div>
          <p className="sh-card-title">{family.me.displayName}</p>
          <p className="sh-muted sh-small">{family.me.email}</p>
        </div>
        <div>
          <p className="sh-label">Пространство</p>
          <p>{family.householdName}</p>
          <p className="sh-muted sh-small">Участники: {family.members.map((m) => m.displayName).join(' и ')}</p>
        </div>
      </section>
      <section className="sh-card sh-stack">
        <fieldset className="sh-fieldset">
          <legend className="sh-label">Тема</legend>
          <div className="sh-segment" role="radiogroup">
            {THEMES.map((t) => (
              <label key={t.value} className="sh-segment-item" data-checked={theme === t.value || undefined}>
                <input type="radio" name="sh-theme" value={t.value} checked={theme === t.value} onChange={() => onTheme(t.value)} />
                {t.label}
              </label>
            ))}
          </div>
        </fieldset>
      </section>
      <button
        className="sh-btn sh-btn-secondary sh-full" disabled={busy}
        onClick={async () => { setBusy(true); await supabase.auth.signOut(); setBusy(false) }}
      >
        Выйти
      </button>
      <p className="sh-muted sh-small sh-version">Версия {APP_VERSION}</p>
    </div>
  )
}
