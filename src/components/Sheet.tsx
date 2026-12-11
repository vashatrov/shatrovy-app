import { observeVisibleViewport, revealFocusedField, visibleViewport } from '../lib/visibleViewport'
import { useEffect, useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

// Нижняя панель на телефоне и диалог по центру на широком экране.
// Esc и тап по фону закрывают; фокус уходит внутрь и возвращается обратно.
export function Sheet({ title, onClose, children, footer, headerAction, focusPanel = false }: {
  title: string
  onClose: () => void
  children: ReactNode
  footer?: ReactNode
  headerAction?: ReactNode
  focusPanel?: boolean
}) {
  const titleId = useId()
  const root = document.getElementById('sh-root')
  const backdrop = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    const first = panel.current?.querySelector<HTMLElement>('input, select, textarea, button:not(.sh-sheet-close)')
    ;(focusPanel ? panel.current : first ?? panel.current)?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const openChoices = Array.from(panel.current?.querySelectorAll<HTMLDetailsElement>('details.sh-rounded-choice[open]') ?? [])
        if (openChoices.length) {
          e.preventDefault()
          e.stopPropagation()
          const last = openChoices.at(-1)
          if (last) { last.open = false; last.querySelector('summary')?.focus() }
        } else { e.stopPropagation(); closeRef.current() }
      }
      if (e.key === 'Tab' && panel.current) {
        const items = Array.from(panel.current.querySelectorAll<HTMLElement>(
          'button:not(:disabled), input:not(:disabled), select, textarea, a[href]',
        ))
        if (!items.length) return
        const a = items[0], z = items[items.length - 1]
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() }
      }
    }
    let lastFocus: Element | null = null
    let lastTop = -1
    let lastBottom = -1
    const stopViewport = observeVisibleViewport(() => {
      if (!root || !backdrop.current) return
      const bounds = root.getBoundingClientRect()
      const viewport = visibleViewport()
      backdrop.current.style.setProperty('--sheet-top', Math.max(0, viewport.top - bounds.top) + 'px')
      backdrop.current.style.setProperty('--sheet-bottom', Math.max(0, bounds.bottom - viewport.bottom) + 'px')
      backdrop.current.toggleAttribute('data-keyboard', viewport.keyboard)
      const body = panel.current?.querySelector<HTMLElement>('.sh-sheet-body')
      const focus = document.activeElement
      if (body && viewport.keyboard &&
          (focus !== lastFocus || viewport.top !== lastTop || viewport.bottom !== lastBottom)) {
        revealFocusedField(body, viewport.bottom)
      }
      lastFocus = focus
      lastTop = viewport.top
      lastBottom = viewport.bottom
    })
    document.addEventListener('keydown', onKey, true)
    return () => {
      stopViewport()
      document.removeEventListener('keydown', onKey, true)
      prev?.focus?.({ preventScroll: true })
    }
  }, [root, focusPanel])

  return createPortal(
    <div className={headerAction ? "sh-sheet-backdrop sh-sheet-backdrop-form" : "sh-sheet-backdrop"} ref={backdrop} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="sh-sheet" role="dialog" aria-modal="true" aria-labelledby={titleId} ref={panel} tabIndex={-1}>
        <div className={headerAction ? "sh-sheet-head sh-sheet-head-action" : "sh-sheet-head"}>
          <h2 className="sh-section-title" id={titleId}>{title}</h2>
          <button type="button" className="sh-icon-btn sh-sheet-close" aria-label="Закрыть" onClick={onClose}><X size={22} aria-hidden="true" /></button>
          {headerAction}
        </div>
        <div className="sh-sheet-body">{children}</div>
        {footer && <div className="sh-sheet-foot">{footer}</div>}
      </div>
    </div>, root ?? document.body,
  )
}
