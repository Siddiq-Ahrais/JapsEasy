import { useEffect, useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Monitor, Moon, ShieldCheck, Sun } from 'lucide-react'
import { TurnstileWidget } from '../components/auth/TurnstileWidget'
import { LanguageSwitch } from '../components/layout/LanguageSwitch'
import { OfflineBanner } from '../components/layout/OfflineBanner'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { SegmentedControl } from '../components/ui/SegmentedControl'
import { useI18n } from '../i18n/useI18n'
import type { MessageKey } from '../i18n/messages'
import { api, ApiFailure } from '../lib/api'
import { useSession } from '../state/useSession'
import { themes, useTheme } from '../state/useTheme'
import type { ActiveMvpJlpt } from '../types/api'

type AuthMode = 'login' | 'register'

const field = 'mt-1.5 block w-full min-w-0 rounded-lg border border-hairline bg-canvas px-3 py-2.5 text-sm font-normal text-ink focus:border-indigo focus:outline-none'

export function LoginPage() {
  const { t, lang } = useI18n()
  const { theme, setTheme } = useTheme()
  const { isAuthenticated, isLoading, login, register } = useSession()
  const navigate = useNavigate()
  const location = useLocation()
  const destination = (location.state as { from?: string } | null)?.from ?? '/'

  const [mode, setMode] = useState<AuthMode>('login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [startingJlpt, setStartingJlpt] = useState<ActiveMvpJlpt>('N5')
  const [showPassword, setShowPassword] = useState(false)
  const [sitekey, setSitekey] = useState('')
  const [configError, setConfigError] = useState(false)
  const [captchaToken, setCaptchaToken] = useState('')
  const [captchaError, setCaptchaError] = useState(false)
  const [resetNonce, setResetNonce] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [errorKey, setErrorKey] = useState<MessageKey | null>(null)

  useEffect(() => {
    let live = true
    void api.authConfig()
      .then(cfg => {
        if (!live) return
        setSitekey(cfg.turnstile_sitekey)
        setConfigError(!cfg.turnstile_sitekey)
      })
      .catch(() => {
        if (live) setConfigError(true)
      })
    return () => { live = false }
  }, [])

  if (!isLoading && isAuthenticated) {
    return <Navigate to={destination} replace />
  }

  function switchMode(next: AuthMode) {
    setMode(next)
    setErrorKey(null)
    setCaptchaError(false)
    setCaptchaToken('')
    setResetNonce(n => n + 1)
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorKey(null)
    setCaptchaError(false)

    const trimmed = username.trim()
    if (!/^[a-zA-Z0-9][a-zA-Z0-9_.-]{2,23}$/.test(trimmed)) {
      setErrorKey('authBadUsername')
      return
    }
    if (password.length < 8) {
      setErrorKey('authShortPassword')
      return
    }
    if (mode === 'register' && password !== confirmPassword) {
      setErrorKey('authPasswordMismatch')
      return
    }
    if (!captchaToken) {
      setErrorKey('authCaptchaRequired')
      return
    }

    setSubmitting(true)
    try {
      if (mode === 'register') {
        await register({
          username: trimmed,
          password,
          cf_turnstile_response: captchaToken,
          lang_ui: lang,
          current_jlpt: startingJlpt,
        })
      } else {
        await login({
          username: trimmed,
          password,
          cf_turnstile_response: captchaToken,
        })
      }
      navigate(destination, { replace: true })
    } catch (error) {
      if (error instanceof ApiFailure) {
        if (error.code === 'USERNAME_TAKEN' || error.status === 409) setErrorKey('authUsernameTaken')
        else if (error.code === 'CAPTCHA_FAILED' || error.status === 403) setErrorKey('authCaptchaFailed')
        else if (error.status === 401) setErrorKey('authInvalidCredentials')
        else if (error.status === 400) setErrorKey('authValidationError')
        else setErrorKey('authNetworkError')
      } else {
        setErrorKey('authNetworkError')
      }
    } finally {
      // Turnstile tokens are single-use: always reset after every submission attempt.
      setCaptchaToken('')
      setResetNonce(n => n + 1)
      setSubmitting(false)
    }
  }

  const Icon = { system: Monitor, dark: Moon, light: Sun }[theme]
  const turnstileTheme = theme === 'system' ? 'auto' : theme

  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-hairline bg-canvas px-4 lg:px-8">
        <div className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <img src="/mark.svg" alt="" className="size-6" />
          JapsEasy
        </div>
        <div className="flex items-center gap-2 lg:gap-3">
          <LanguageSwitch />
          <label className="relative grid size-9 place-items-center rounded-lg hover:bg-subtle focus-within:outline">
            <Icon size={19} />
            <select
              aria-label={t('theme')}
              title={t(theme)}
              value={theme}
              onChange={e => setTheme(themes[e.target.selectedIndex])}
              className="absolute inset-0 w-full opacity-0"
            >
              {themes.map(m => <option key={m} value={m}>{t(m)}</option>)}
            </select>
          </label>
        </div>
      </header>
      <OfflineBanner />

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-5 py-8">
        <div className="mb-6 space-y-2">
          <p className="text-xs font-semibold tracking-wider text-indigo uppercase">JLPT N5 – N3 · 日本語会話</p>
          <h1 className="page-title">{t(mode === 'login' ? 'authLoginTitle' : 'authRegisterTitle')}</h1>
          <p className="text-sm leading-6 text-secondary">{t('authNoEmailSubtitle')}</p>
        </div>

        <Card className="space-y-5 p-5 sm:p-6">
          <SegmentedControl
            label={t('authModeLabel')}
            value={mode}
            onChange={switchMode}
            options={[
              { value: 'login', label: t('authTabLogin') },
              { value: 'register', label: t('authTabRegister') },
            ]}
          />

          <form className="space-y-4 text-sm" onSubmit={e => void onSubmit(e)} noValidate>
            <label className="block font-semibold">
              {t('authUsername')}
              <input
                name="username"
                type="text"
                autoComplete="username"
                autoCapitalize="none"
                spellCheck={false}
                required
                minLength={3}
                maxLength={24}
                placeholder="mis. sakura_n5"
                className={field}
                value={username}
                onChange={e => { setUsername(e.target.value); setErrorKey(null) }}
              />
              {mode === 'register' && (
                <span className="mt-1 block text-xs font-normal text-secondary">{t('authUsernameHint')}</span>
              )}
            </label>

            <label className="block font-semibold">
              {t('authPassword')}
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  required
                  minLength={8}
                  maxLength={128}
                  className={field + ' pr-11'}
                  value={password}
                  onChange={e => { setPassword(e.target.value); setErrorKey(null) }}
                />
                <button
                  type="button"
                  aria-label={t(showPassword ? 'hide' : 'show')}
                  onClick={() => setShowPassword(v => !v)}
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1.5 text-secondary hover:bg-subtle hover:text-ink"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {mode === 'register' && (
                <span className="mt-1 block text-xs font-normal text-secondary">{t('authPasswordHint')}</span>
              )}
            </label>

            {mode === 'register' && (
              <>
                <label className="block font-semibold">
                  {t('authConfirmPassword')}
                  <input
                    name="confirmPassword"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    minLength={8}
                    maxLength={128}
                    className={field}
                    value={confirmPassword}
                    onChange={e => { setConfirmPassword(e.target.value); setErrorKey(null) }}
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="font-semibold">{t('authStartLevel')}</span>
                  <SegmentedControl
                    label={t('authStartLevel')}
                    value={startingJlpt}
                    onChange={setStartingJlpt}
                    options={[
                      { value: 'N5', label: 'N5' },
                      { value: 'N4', label: 'N4' },
                      { value: 'N3', label: 'N3' },
                    ]}
                  />
                </div>
              </>
            )}

            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-secondary">
                <ShieldCheck size={14} className="text-indigo" />
                <span>{t('authCaptchaLabel')}</span>
              </div>
              {sitekey ? (
                <TurnstileWidget
                  sitekey={sitekey}
                  action={mode}
                  theme={turnstileTheme}
                  resetNonce={resetNonce}
                  onToken={token => {
                    setCaptchaToken(token)
                    if (token) {
                      setCaptchaError(false)
                      if (errorKey === 'authCaptchaRequired' || errorKey === 'authCaptchaFailed') setErrorKey(null)
                    }
                  }}
                  onError={() => setCaptchaError(true)}
                />
              ) : (
                <p role="status" className="rounded-lg border border-hairline bg-subtle p-3 text-xs text-secondary">
                  {t(configError ? 'authCaptchaUnavailable' : 'loading')}
                </p>
              )}
              {captchaError && (
                <p role="status" className="text-xs text-vermilion">{t('authCaptchaWidgetError')}</p>
              )}
            </div>

            {errorKey && (
              <p role="alert" className="rounded-lg border border-vermilion/40 bg-vermilion-soft px-3 py-2 text-xs font-medium text-vermilion">
                {t(errorKey)}
              </p>
            )}

            <Button type="submit" disabled={submitting || !sitekey} className="w-full justify-center">
              {submitting
                ? t('loading')
                : t(mode === 'login' ? 'authSubmitLogin' : 'authSubmitRegister')}
            </Button>
          </form>
        </Card>
      </main>

      <footer className="mx-auto flex w-full max-w-md justify-between gap-3 border-t border-hairline px-5 py-5 text-sm text-secondary">
        <span>JapsEasy</span>
        <Link className="hover:underline" to="/credits">{t('credits')}</Link>
      </footer>
    </div>
  )
}
