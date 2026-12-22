import { useState, type FormEvent } from 'react'
import { supabase } from '../../lib/supabase'
import { APP_NAME } from '../../lib/config'
import { ResetRequest } from './ResetRequest'

export function LoginPage({ resetExpired = false }: { resetExpired?: boolean }) {
  const [resetting, setResetting] = useState(resetExpired)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    if (!email.trim() || !password) {
      setError('Введите email и пароль.')
      return
    }
    setBusy(true)
    try {
      const { error: err } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
      if (err) {
        setError(
          err.message.toLowerCase().includes('invalid')
            ? 'Неверный email или пароль.'
            : 'Не удалось войти. Проверьте интернет и VPN и попробуйте ещё раз.',
        )
      }
    } catch {
      setError('Нет связи с сервером. Проверьте интернет и VPN.')
    } finally {
      setBusy(false)
    }
  }

  if (resetting) {
    return <ResetRequest initialEmail={email} expired={resetExpired} onBack={() => setResetting(false)} />
  }

  return (
    <div className="sh-center">
      <form className="sh-card sh-login" onSubmit={onSubmit} noValidate>
        <div className="sh-login-mark" aria-hidden="true">Ш</div>
        <h1 className="sh-page-title">{APP_NAME}</h1>
        <p className="sh-muted">Общее пространство Владимира и Алёны</p>
        <label className="sh-field">
          <span className="sh-label">Email</span>
          <input
            className="sh-input" type="email" name="email" inputMode="email"
            autoComplete="username" autoCapitalize="none" spellCheck={false}
            value={email} onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label className="sh-field">
          <span className="sh-label">Пароль</span>
          <input
            className="sh-input" type="password" name="password" autoComplete="current-password"
            value={password} onChange={(e) => setPassword(e.target.value)}
            aria-describedby={error ? 'sh-login-error' : undefined}
          />
        </label>
        {error && <p className="sh-error" id="sh-login-error" role="alert">{error}</p>}
        <button className="sh-btn sh-btn-primary" type="submit" disabled={busy} aria-busy={busy}>
          {busy ? 'Входим…' : 'Войти'}
        </button>
        <button className="sh-btn sh-btn-quiet" type="button" onClick={() => { setError(null); setResetting(true) }}>Забыли пароль?</button>
      </form>
    </div>
  )
}
