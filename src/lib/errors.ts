// Ошибки сервера -> понятный текст (№3 §2.1: без технических слов).
// Коды PT403/PT404/PT409 задают процедуры в базе.
export interface ServerError { code?: string; message?: string }

export class AppError extends Error {
  kind: 'conflict' | 'forbidden' | 'notFound' | 'invalid' | 'network'
  constructor(kind: AppError['kind'], message: string) {
    super(message)
    this.kind = kind
  }
}

export function toAppError(err: unknown): AppError {
  if (err instanceof AppError) return err
  const e = (err ?? {}) as ServerError
  const code = e.code ?? ''
  if (code === 'PT409') return new AppError('conflict', 'Запись изменилась на другом устройстве.')
  if (code === 'PT403' || code === '42501') return new AppError('forbidden', 'Нет доступа к этой записи.')
  if (code === 'PT404') return new AppError('notFound', 'Запись не найдена: возможно, её уже убрали.')
  if (code === '22023' || code === '23514') return new AppError('invalid', 'Проверьте заполнение полей.')
  return new AppError('network', 'Не удалось сохранить. Проверьте интернет и VPN.')
}
