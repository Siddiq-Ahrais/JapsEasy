import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import './styles/index.css'

// Avoid fetching new Japanese glyph subsets while studying offline.
const fonts = document.querySelector<HTMLLinkElement>('#web-fonts')
function updateFonts() {
  if (!fonts?.dataset.href) return
  if (navigator.onLine) fonts.href = fonts.dataset.href
  else fonts.removeAttribute('href')
}
updateFonts()
window.addEventListener('online', updateFonts)
window.addEventListener('offline', updateFonts)

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  // The browser checks for updates on registration. Waiting workers activate on the next cold start.
  void navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' })
    .then(registration => {
      const notify = () => {
        if (registration.waiting) window.dispatchEvent(new Event('japseasy:update'))
      }
      registration.addEventListener('updatefound', () => registration.installing?.addEventListener('statechange', notify))
      registration.installing?.addEventListener('statechange', notify)
      notify()
    })
    .catch(() => { /* Settings reports registration failure. Online study remains available. */ })
    .finally(() => window.dispatchEvent(new Event('japseasy:worker')))
}
