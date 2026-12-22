import { useState, type FormEvent } from 'react'
import { supabase } from '../../lib/supabase'
import { APP_URL } from '../../lib/config'

type Props = { initialEmail: string; expired: boolean; onBack: () => void }

export function ResetRequest({ initialEmail, expired, onBack }: Props) {
  const [email, setEmail] = useState(initialEmail)
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<string | null>(
    expired ? 'Ссылка устарела или уже использована. Запросите новое письмо.' : null,
  )

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    if (!email.trim()) {
      setError('Введите email.')
      return
    }
    setBusy(true)
    try {
      const { error: err } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: APP_URL })
      if (!err) setSent(true)
      else if (err.status === 429) setError('Письма уже запрашивали недавно. Проверьте почту или попробуйте через час.')
      else if (err.code === 'email_address_not_authorized') setError('На этот адрес письма пока не отправляются. Обратитесь к Владимиру.')
      else if (err.code === 'validation_failed' || err.code === 'email_address_invalid') setError('Проверьте адрес email.')
      else setError('Не удалось отправить письмо. Проверьте интернет и VPN и попробуйте ещё раз.')
    } catch {
      setError('Нет связи с сервером. Проверьте интернет и VPN.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="sh-center">
      <form className="sh-card sh-login" onSubmit={onSubmit} noValidate>
        <h1 className="sh-page-title">Сброс пароля</h1>
        {sent ? (
          <p role="status">
            Если аккаунт {email.trim()} существует, на него придёт письмо со ссылкой. Откройте её и задайте новый пароль. Проверьте и папку «Спам».
          </p>
        ) : (
          <>
            <p className="sh-muted">Пришлём ссылку, по которой можно задать новый пароль.</p>
            <label className="sh-field">
              <span className="sh-label">Email</span>
              <input
                className="sh-input" type="email" name="email" inputMode="email"
                autoComplete="username" autoCapitalize="none" spellCheck={false}
                value={email} onChange={(e) => setEmail(e.target.value)}
                aria-describedby={error ? 'sh-reset-error' : undefined}
              />
            </label>
            {error && <p className="sh-error" id="sh-reset-error" role="alert">{error}</p>}
            <button className="sh-btn sh-btn-primary" type="submit" disabled={busy} aria-busy={busy}>
              {busy ? 'Отправляем…' : 'Отправить письмо'}
            </button>
          </>
        )}
        <button className="sh-btn sh-btn-quiet" type="button" onClick={onBack}>Вернуться ко входу</button>
      </form>
    </div>
  )
}
