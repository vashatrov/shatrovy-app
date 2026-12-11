// The keyboard can shrink only the visual viewport, not a PWA or iframe's layout.
export function visibleViewport() {
  const visual = window.visualViewport
  const top = visual?.offsetTop ?? 0
  const height = visual?.height ?? window.innerHeight
  const app = document.getElementById('sh-root')
  const baseline = Math.max(window.innerHeight, app?.clientHeight ?? 0)
  const keyboard = Math.abs((visual?.scale ?? 1) - 1) < .05 && baseline - height > 130
  const appleTouch = navigator.maxTouchPoints > 0 && /iPhone|iPad|Macintosh/.test(navigator.userAgent)
  // iOS's native form accessory can overlap the lowest part of the reported area.
  const accessory = keyboard && appleTouch ? Math.min(48, height * .16) : 0
  return { top, bottom: top + height - accessory, keyboard }
}

export function observeVisibleViewport(update: () => void) {
  let frame = 0
  const schedule = () => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(update)
  }
  const visual = window.visualViewport
  const remove = [
    [window, 'resize'], [window, 'scroll'],
    [visual, 'resize'], [visual, 'scroll'],
    [document, 'focusin'], [document, 'focusout'],
  ].map(([target, name]) => {
    const node = target as EventTarget | null
    node?.addEventListener(name as string, schedule, true)
    return () => node?.removeEventListener(name as string, schedule, true)
  })
  schedule()
  return () => { cancelAnimationFrame(frame); remove.forEach(unbind => unbind()) }
}

export function revealFocusedField(scrollport: HTMLElement, bottom = scrollport.getBoundingClientRect().bottom) {
  const active = document.activeElement
  if (!(active instanceof HTMLElement) || !scrollport.contains(active) ||
    !active.matches('input:not([type=hidden]), textarea, select, [contenteditable=true]')) return
  const field = active.getBoundingClientRect()
  const viewport = scrollport.getBoundingClientRect()
  const limit = Math.min(bottom, viewport.bottom)
  if (field.height > limit - viewport.top - 16) scrollport.scrollTop += field.top - viewport.top - 8
  else if (field.bottom > limit - 8) scrollport.scrollTop += field.bottom - limit + 8
  else if (field.top < viewport.top + 8) scrollport.scrollTop += field.top - viewport.top - 8
}
