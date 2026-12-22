// Ссылка из письма о сбросе пароля возвращает в приложение с ключами в hash:
// #access_token=…&refresh_token=…&type=recovery либо #error=…&error_code=otp_expired
export type Recovery =
  | { status: 'ready'; accessToken: string; refreshToken: string }
  | { status: 'failed' }

export function parseRecovery(hash: string): Recovery | null {
  const params = new URLSearchParams(hash.replace(/^#/, ''))
  if (params.get('type') === 'recovery') {
    const accessToken = params.get('access_token')
    const refreshToken = params.get('refresh_token')
    return accessToken && refreshToken ? { status: 'ready', accessToken, refreshToken } : { status: 'failed' }
  }
  return params.has('error') && params.has('error_code') ? { status: 'failed' } : null
}

// Вызывается до первого рендера: ключи не должны остаться в адресе и истории
// или попасть в роутер.
export function takeRecovery(): Recovery | null {
  const recovery = parseRecovery(window.location.hash)
  if (recovery) window.history.replaceState(window.history.state, '', window.location.pathname + '#/')
  return recovery
}
