import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'

// Короткое уведомление внизу экрана с одной кнопкой («Вернуть», «Повторить»).
export interface ToastInput {
  text: string
  actionLabel?: string
  onAction?: () => void
  tone?: 'info' | 'error'
  ms?: number
}
interface ToastItem extends ToastInput { id: number }

const Ctx = createContext<(t: ToastInput) => void>(() => {})

export function useToast() {
  return useContext(Ctx)
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastItem | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const seq = useRef(0)

  const show = useCallback((t: ToastInput) => {
    clearTimeout(timer.current)
    const item = { ...t, id: ++seq.current }
    setToast(item)
    timer.current = setTimeout(() => setToast((cur) => (cur?.id === item.id ? null : cur)), t.ms ?? (t.onAction ? 8000 : 4000))
  }, [])

  useEffect(() => () => clearTimeout(timer.current), [])

  return (
    <Ctx.Provider value={show}>
      {children}
      <div className="sh-toast-zone" aria-live="polite" role="status">
        {toast && (
          <div className={'sh-toast' + (toast.tone === 'error' ? ' sh-toast-error' : '')}>
            <span className="sh-toast-text">{toast.text}</span>
            {toast.actionLabel && toast.onAction && (
              <button
                className="sh-toast-action"
                onClick={() => { const a = toast.onAction; setToast(null); a?.() }}
              >
                {toast.actionLabel}
              </button>
            )}
          </div>
        )}
      </div>
    </Ctx.Provider>
  )
}
