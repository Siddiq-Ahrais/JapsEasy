import { useEffect, useRef } from 'react'

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string
      action: 'login' | 'register'
      theme?: 'light' | 'dark' | 'auto'
      callback: (token: string) => void
      'expired-callback': () => void
      'error-callback': () => void
    },
  ) => string
  reset: (widgetId: string) => void
  remove: (widgetId: string) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
let scriptPromise: Promise<TurnstileApi> | null = null

function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile)
  if (scriptPromise) return scriptPromise

  scriptPromise = new Promise<TurnstileApi>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`)
    const done = () => {
      if (window.turnstile) resolve(window.turnstile)
      else {
        scriptPromise = null
        reject(new Error('Turnstile API unavailable'))
      }
    }
    const fail = () => {
      scriptPromise = null
      reject(new Error('Failed to load Cloudflare Turnstile'))
    }
    if (existing) {
      existing.addEventListener('load', done, { once: true })
      existing.addEventListener('error', fail, { once: true })
      return
    }
    const script = document.createElement('script')
    script.src = SCRIPT_SRC
    script.async = true
    script.defer = true
    script.addEventListener('load', done, { once: true })
    script.addEventListener('error', fail, { once: true })
    document.head.appendChild(script)
  })
  return scriptPromise
}

interface TurnstileWidgetProps {
  sitekey: string
  action: 'login' | 'register'
  theme: 'light' | 'dark' | 'auto'
  resetNonce: number
  onToken: (token: string) => void
  onError?: () => void
}

export function TurnstileWidget({ sitekey, action, theme, resetNonce, onToken, onError }: TurnstileWidgetProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const widgetIdRef = useRef<string | null>(null)
  const callbacksRef = useRef({ onToken, onError })
  useEffect(() => {
    callbacksRef.current = { onToken, onError }
  }, [onToken, onError])

  useEffect(() => {
    if (!sitekey) return
    let cancelled = false

    void loadTurnstile()
      .then(api => {
        if (cancelled || !hostRef.current) return
        hostRef.current.innerHTML = ''
        widgetIdRef.current = api.render(hostRef.current, {
          sitekey,
          action,
          theme,
          callback: token => callbacksRef.current.onToken(token),
          'expired-callback': () => callbacksRef.current.onToken(''),
          'error-callback': () => {
            callbacksRef.current.onToken('')
            callbacksRef.current.onError?.()
          },
        })
      })
      .catch(() => {
        if (!cancelled) {
          callbacksRef.current.onToken('')
          callbacksRef.current.onError?.()
        }
      })

    return () => {
      cancelled = true
      const id = widgetIdRef.current
      widgetIdRef.current = null
      if (id !== null) {
        try { window.turnstile?.remove(id) } catch { /* widget already removed */ }
      }
    }
  }, [sitekey, action, theme])

  useEffect(() => {
    if (resetNonce === 0) return
    const id = widgetIdRef.current
    if (id !== null) {
      try { window.turnstile?.reset(id) } catch { /* ignore reset failure */ }
    }
  }, [resetNonce])

  return <div ref={hostRef} className="min-h-[65px]" />
}
