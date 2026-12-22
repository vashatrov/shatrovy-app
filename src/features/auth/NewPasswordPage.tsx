import { useEffect, useState, type FormEvent } from 'react'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { supabase } from '../../lib/supabase'
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from '../../lib/config'

const MIN_LENGTH = 8

type Props = {
  accessToken: string
  refreshToken: string
  onDone: () => void
  onExpired: () => void
}

export function NewPasswordPage({ accessToken, refreshToken, onDone, onExpired }: Props) {
  // Отдельный клиент без хранилища: пока пароль не задан, вход по ссылке
  // не сохраняется на устройстве и не подменяет текущий аккаунт.
  const [client] = useState<SupabaseClient>(() => createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: 'shatrovy-recovery' },
  }))
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [repeat, setRepeat] = useState('')
  const [busy, setBusy] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let current = true
    void client.auth.getUser(accessToken).then(({ data }) => {
      if (current && data.user?.email) setEmail(data.user.email)
    })
    return () => { current = false }
  }, [client, accessToken])

  async function signIn() {
    const { data } = await client.auth.getSession()
    if (!data.session) return false
    const { error: err } = await supabase.auth.setSession({
      access_token: data.session.access_token, refresh_token: data.session.refresh_token,
    })
    return !err
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    if (password.length < MIN_LENGTH) {
      setError(`Нужно не меньше ${MIN_LENGTH} символов.`)
      return
    }
    if (password !== repeat) {
      setError('Пароли не совпадают.')
      return
    }
    setBusy(true)
    try {
      const { data: active } = await client.auth.getSession()
      if (!active.session) {
        const { error: err } = await client.auth.setSession({ access_token: accessToken, refresh_token: refreshToken })
        if (err) {
          if (err.status && err.status >= 400 && err.status < 500 && err.status !== 429) onExpired()
          else setError('Нет связи с сервером. Проверьте интернет и VPN.')
          return
        }
      }
      const { error: err } = await client.auth.updateUser({ password })
      if (err) {
        if (err.code === 'same_password') setError('Это ваш прежний пароль. Войдите с ним или задайте другой.')
        else if (err.code === 'weak_password') setError('Пароль слишком простой. Придумайте другой.')
        else if (err.status === 401 || err.status === 403) onExpired()
        else setError('Не удалось сохранить пароль. Проверьте интернет и VPN и попробуйте ещё раз.')
        return
      }
      setSaved(true)
      if (await signIn()) onDone()
    } catch {
      setError('Нет связи с сервером. Проверьте интернет и VPN.')
    } finally {
      setBusy(false)
    }
  }

  if (saved && !busy) {
    return (
      <div className="sh-center">
        <div className="sh-card sh-state">
          <h1 className="sh-section-title">Пароль изменён</h1>
          <p className="sh-muted">Войдите с новым паролем.</p>
          <button className="sh-btn sh-btn-primary" onClick={onDone}>Продолжить</button>
        </div>
      </div>
    )
  }

  return (
    <div className="sh-center">
      <form className="sh-card sh-login" onSubmit={onSubmit} noValidate>
        <h1 className="sh-page-title">Новый пароль</h1>
        <p className="sh-muted">Другие устройства выйдут из аккаунта: на них нужно будет войти с новым паролем.</p>
        {email && (
          <label className="sh-field">
            <span className="sh-label">Email</span>
            <input className="sh-input" type="email" name="email" autoComplete="username" value={email} readOnly />
          </label>
        )}
        <label className="sh-field">
          <span className="sh-label">Новый пароль</span>
          <input
            className="sh-input" type="password" name="new-password" autoComplete="new-password"
            value={password} onChange={(e) => setPassword(e.target.value)}
            aria-describedby={error ? 'sh-new-password-error' : undefined}
          />
        </label>
        <label className="sh-field">
          <span className="sh-label">Повторите пароль</span>
          <input
            className="sh-input" type="password" name="repeat-password" autoComplete="new-password"
            value={repeat} onChange={(e) => setRepeat(e.target.value)}
          />
        </label>
        {error && <p className="sh-error" id="sh-new-password-error" role="alert">{error}</p>}
        <button className="sh-btn sh-btn-primary" type="submit" disabled={busy} aria-busy={busy}>
          {busy ? 'Сохраняем…' : 'Сохранить и войти'}
        </button>
      </form>
    </div>
  )
}
