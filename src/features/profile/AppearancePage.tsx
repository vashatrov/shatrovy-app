import { ACCENTS, THEMES, accentColor, type Accent, type Palette, type ThemeChoice } from '../../lib/appearance'

type Props = { theme: ThemeChoice; onTheme: (t: ThemeChoice) => void; appearance: Palette; accent: Accent; onAccent: (a: Accent) => void }

export function AppearancePage({ theme, onTheme, appearance, accent, onAccent }: Props) {
  return (
    <div className="sh-page">
      <header className="sh-page-header">
        <h1 className="sh-page-title">Оформление</h1>
      </header>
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
              const color = accentColor(value, appearance)
              return <label className="sh-accent-option" key={value} data-checked={accent === value || undefined}>
                <input type="radio" name="sh-accent" value={value} checked={accent === value} onChange={() => onAccent(value)} />
                <span className="sh-accent-swatch" style={{ backgroundColor: color }} aria-hidden="true" />
                <span>{ACCENTS[value]}<small>{color}</small></span>
              </label>
            })}
          </div>
          <p className="sh-muted sh-small">Свой цвет для кнопок и выделений. Цвета статусов не меняются.</p>
        </fieldset>
      </section>
    </div>
  )
}
