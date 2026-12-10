import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import { APP_VERSION } from '../../lib/config'
import type { Family } from '../../app/useFamily'
import { ACCENTS, THEMES, type Accent, type Palette, type ThemeChoice } from '../../lib/appearance'

type Props = { family: Family; theme: ThemeChoice; onTheme: (t: ThemeChoice) => void; appearance: Palette; accent: Accent; onAccent: (a: Accent) => void }

export function ProfilePage({ family, theme, onTheme, appearance, accent, onAccent }: Props) {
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
          <div className="sh-segment sh-theme-grid">
            {THEMES.map((t) => (
              <label key={t.value} className="sh-segment-item" data-checked={theme === t.value || undefined}>
                <input type="radio" name="sh-theme" value={t.value} checked={theme === t.value} onChange={() => onTheme(t.value)} />
                {t.label}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="sh-fieldset">
          <legend className="sh-label">Акцентный цвет</legend>
          <div className="sh-accent-grid">
            {(Object.keys(ACCENTS) as Accent[]).map((value) => {
              const option = ACCENTS[value]
              return <label className="sh-accent-option" key={value} data-checked={accent === value || undefined}>
                <input type="radio" name="sh-accent" value={value} checked={accent === value} onChange={() => onAccent(value)} />
                <span className="sh-accent-swatch" style={{ backgroundColor: option[appearance] }} aria-hidden="true" />
                <span>{option.label}<small>{option[appearance]}</small></span>
              </label>
            })}
          </div>
          <p className="sh-muted sh-small">Свой цвет для кнопок и выделений. Цвета статусов не меняются.</p>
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
