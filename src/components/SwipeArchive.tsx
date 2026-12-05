import { useRef, useState, type ReactNode } from 'react'

export function SwipeArchive({ children, onArchive, disabled = false }: {
  children: ReactNode; onArchive: () => void; disabled?: boolean
}) {
  const [open, setOpen] = useState(false)
  const start = useRef<{ id: number; x: number; y: number } | null>(null)
  const swallow = useRef(false)
  if (disabled) return <>{children}</>
  return <div className="sh-swipe-archive" data-open={open}>
    <button type="button" className="sh-swipe-archive-action" hidden={!open} onClick={() => { setOpen(false); onArchive() }}>В архив</button>
    <div className="sh-swipe-archive-body"
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return
        start.current = { id:event.pointerId, x:event.clientX, y:event.clientY }
        swallow.current = false
        // Capture on the actual target so ordinary clicks still reach their button.
        if (event.target instanceof Element) event.target.setPointerCapture(event.pointerId)
      }}
      onPointerCancel={() => { start.current = null }}
      onPointerUp={event => {
        const point = start.current
        start.current = null
        if (!point || point.id !== event.pointerId) return
        const dx = event.clientX - point.x
        if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(event.clientY - point.y)) return
        swallow.current = true
        setOpen(dx < 0)
      }}
      onClickCapture={event => {
        if (swallow.current && event.detail) { event.stopPropagation(); event.preventDefault() }
        swallow.current = false
      }}>
      {children}
    </div>
  </div>
}
