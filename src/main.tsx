import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import css from './styles/app.css?inline'
import { App } from './app/App'
import { APP_NAME } from './lib/config'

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
  ensureMeta('apple-mobile-web-app-status-bar-style', 'default')
  ensureMeta('robots', 'noindex, nofollow')

  const style = document.createElement('style')
  style.id = 'sh-styles'
  style.textContent = css
  document.head.appendChild(style)
  document.documentElement.classList.add('sh-page-lock')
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
  createRoot(root).render(
    <StrictMode>
      <App root={root} />
    </StrictMode>,
  )
}
