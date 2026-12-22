import { visibleViewport } from './lib/visibleViewport'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import css from './styles/app.css?inline'
import { App } from './app/App'
import { APP_NAME } from './lib/config'
import { takeRecovery } from './lib/recovery'

// Точка входа. На странице Tilda загрузчик кладёт <div id="sh-root"> и подключает этот файл.
// Все стили приложения ограничены #sh-root, чтобы не трогать стили Tilda и наоборот.

function ensureMeta(name: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.name = name
    document.head.appendChild(el)
  }
  el.content = content
}

function prepareDocument() {
  // Безопасные зоны iPhone работают только с viewport-fit=cover.
  const vp = document.querySelector<HTMLMetaElement>('meta[name="viewport"]')
  if (vp && !vp.content.includes('viewport-fit')) vp.content += ', viewport-fit=cover'
  // Запасной вариант на случай, если мета-теги не заданы в HEAD страницы Tilda.
  ensureMeta('apple-mobile-web-app-capable', 'yes')
  ensureMeta('mobile-web-app-capable', 'yes')
  ensureMeta('apple-mobile-web-app-title', APP_NAME)
  ensureMeta('apple-mobile-web-app-status-bar-style', 'black-translucent')
  ensureMeta('robots', 'noindex, nofollow')
  document.title = APP_NAME

  // Keep the 180 px icon from the same origin as the app bundle, also on Tilda.
  let touchIcon = document.head.querySelector<HTMLLinkElement>('link[rel="apple-touch-icon"][sizes="180x180"]')
  if (!touchIcon) {
    touchIcon = document.createElement('link')
    touchIcon.rel = 'apple-touch-icon'
    touchIcon.setAttribute('sizes', '180x180')
    document.head.appendChild(touchIcon)
  }
  touchIcon.href = import.meta.env.DEV ? '/icon-180.png' : new URL('./icon-180.png', import.meta.url).href


  const style = document.createElement('style')
  style.id = 'sh-styles'
  style.textContent = css
  document.head.appendChild(style)
  document.documentElement.classList.add('sh-page-lock')
}

// iOS 26, приложение с экрана «Домой»: fixed-слои обрезаются по слишком короткой
// высоте окна. Как в приложении для коучей: в standalone ставим корень absolute
// на полную высоту экрана и сами считаем отступ сверху.
function fitStandalone(root: HTMLElement) {
  const nav = window.navigator as Navigator & { standalone?: boolean }
  const standalone = nav.standalone === true || window.matchMedia?.('(display-mode: standalone)').matches
  if (!standalone) return
  root.classList.add('sh-standalone')
  const fit = () => {
    const land = window.matchMedia?.('(orientation: landscape)').matches
    const sh = land ? Math.min(screen.width, screen.height) : Math.max(screen.width, screen.height)
    const ih = window.innerHeight
    const gap = sh - ih
    const h = Math.max(ih, sh) + 'px'
    root.style.setProperty('--sh-h', h)
    document.documentElement.style.setProperty('--sh-full', h)
    root.style.setProperty('--sh-top', (gap > 0 && gap < 90 ? gap : 0) + 'px')
    if (!visibleViewport().keyboard) window.scrollTo(0, 0)
  }
  fit()
  window.addEventListener('resize', fit)
  window.addEventListener('orientationchange', () => setTimeout(fit, 300))
}

let root = document.getElementById('sh-root')
if (!root) {
  root = document.createElement('div')
  root.id = 'sh-root'
  document.body.appendChild(root)
}
if (!root.dataset.mounted) {
  root.dataset.mounted = '1'
  root.lang = 'ru'
  prepareDocument()
  fitStandalone(root)
  const recovery = takeRecovery()
  createRoot(root).render(
    <StrictMode>
      <App root={root} initialRecovery={recovery} />
    </StrictMode>,
  )
}
