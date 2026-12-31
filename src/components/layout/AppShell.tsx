import { useByokProvider } from '../../lib/byok'
import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { BookOpen, BookText, CalendarCheck, ChevronDown, Ellipsis, Layers, LogOut, Map, Monitor, Moon, PenTool, ScrollText, Settings, Sun } from 'lucide-react'
import { useI18n } from '../../i18n/useI18n'
import { useSession } from '../../state/useSession'
import { saveChoice } from '../../lib/storage'
import { useTheme, themes } from '../../state/useTheme'
import { JlptSeal } from '../ui/JlptSeal'
import { LanguageSwitch } from './LanguageSwitch'
import { OfflineBanner } from './OfflineBanner'

const primary = [
  ['/', 'study', 'study', BookOpen],
  ['/levels', 'levels', 'shortLevels', Map],
  ['/srs', 'srs', 'srs', Layers],
  ['/dictionary', 'dictionary', 'shortDict', BookText],
] as const
const studyTools = [
  ['/writing', 'navWriting', PenTool],
  ['/daily-drill', 'navDailyDrill', CalendarCheck],
] as const
const utility = [
  ['/settings', 'settings', Settings],
  ['/credits', 'credits', ScrollText],
] as const
const levels = ['N5', 'N4', 'N3', 'N2', 'N1'] as const

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2 text-lg font-bold tracking-tight lg:text-xl">
      <img src="/mark.svg" alt="" className="size-6 lg:size-7" />JapsEasy
    </Link>
  )
}

function Tools() {
  const { t } = useI18n()
  const { theme, setTheme } = useTheme()
  const { quota, isApiOffline, isLoading } = useSession()
  const byok = useByokProvider()
  const remaining = quota && !isApiOffline && !isLoading
    ? `${quota.ai_turns_remaining}/${quota.ai_turns_limit}` : '—'
  const Icon = { system: Monitor, dark: Moon, light: Sun }[theme]
  return (
    <div className="flex items-center gap-2 lg:gap-4">
      <span title={!byok && remaining === '—' ? t('quota') : undefined} className="rounded-full border border-hairline px-2 py-1 text-xs font-semibold text-secondary tabular-nums">{byok ? 'BYOK' : 'AI ' + remaining}</span>
      <LanguageSwitch />
      <label className="relative grid size-9 place-items-center rounded-lg hover:bg-subtle focus-within:outline">
        <Icon size={19} />
        <select aria-label={t('theme')} title={t(theme)} value={theme}
          onChange={e => setTheme(themes[e.target.selectedIndex])}
          className="absolute inset-0 w-full opacity-0">
          {themes.map(mode => <option key={mode} value={mode}>{t(mode)}</option>)}
        </select>
      </label>
    </div>
  )
}

export function AppShell() {
  const { t } = useI18n()
  const navigate = useNavigate()
  const { pathname, hash } = useLocation()
  const { activeJlpt: active, user, stats, updatePreferences, logout } = useSession()
  const due = stats?.srs_due_count ?? 0
  const badge = due > 0 && <span className="rounded-full bg-indigo px-1.5 text-xs text-surface tabular-nums">{due}</span>

  async function handleLogout() {
    await logout()
    navigate('/login', { replace: true })
  }

  function switchLevel(level: string) {
    if (level === 'N5' || level === 'N4' || level === 'N3') {
      saveChoice('onboarding', 'done')
      void updatePreferences({ current_jlpt: level }).catch(() => { /* Keep the local level. */ })
    }
    navigate('/levels/' + level.toLowerCase())
  }
  useEffect(() => {
    if (hash === '#roadmap') document.getElementById('roadmap')?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  const railLink = 'flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold text-secondary hover:bg-subtle aria-[current=page]:bg-indigo-soft aria-[current=page]:text-indigo'
  const tab = 'flex flex-col items-center justify-center gap-1 text-[11px] font-semibold text-secondary aria-[current=page]:text-indigo aria-[current=page]:bg-indigo-soft'
  return (
    <div className="lg:pl-[232px]">
      <aside className="fixed inset-y-0 left-0 hidden w-[232px] flex-col overflow-y-auto border-r border-hairline px-4 lg:flex">
        <div className="flex items-center justify-between px-2 py-6"><Brand /><JlptSeal level={active} /></div>
        <nav aria-label={t('nav')} className="flex flex-1 flex-col gap-1 py-4">
          {primary.map(([path, name, , Icon]) => (
            <NavLink key={path} to={path} className={railLink}><Icon size={19} />{t(name)}{name === 'srs' && badge}</NavLink>
          ))}
          <div className="my-2 border-t border-hairline pt-2 space-y-1">
            {studyTools.map(([path, name, Icon]) => (
              <NavLink key={path} to={path} className={railLink}><Icon size={18} />{t(name)}</NavLink>
            ))}
          </div>
          <div className="mt-auto space-y-1 border-t border-hairline pt-4">
            {user && (
              <p className="truncate px-3 pb-1 text-xs font-semibold text-secondary">
                @{user.username ?? user.handle}
              </p>
            )}
            {utility.map(([path, name, Icon]) => (
              <NavLink key={path} to={path} className={railLink}><Icon size={18} />{t(name)}</NavLink>
            ))}
            <button type="button" onClick={() => void handleLogout()} className={railLink + ' w-full text-left'}>
              <LogOut size={18} />{t('logout')}
            </button>
          </div>
        </nav>
      </aside>
      <div className="flex min-h-dvh flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
        <header className="sticky top-0 z-10 flex h-[52px] items-center justify-between border-b border-hairline bg-canvas px-3 lg:h-14 lg:px-8">
          <div className="lg:hidden"><Brand /></div>
          <label className="relative hidden items-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold hover:bg-subtle focus-within:outline lg:flex">
            JLPT {active}<ChevronDown size={16} />
            <select aria-label={t('choose')} value={active} onChange={e => switchLevel(e.target.value)}
              className="absolute inset-0 w-full opacity-0">
              {levels.map(level => <option key={level} value={level}>{level}{(level === 'N2' || level === 'N1') && ' · ' + t('roadmap')}</option>)}
            </select>
          </label>
          <Tools />
        </header>
        <OfflineBanner />
        <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-7 lg:px-8"><Outlet /></main>
        <footer className="mx-auto flex w-full max-w-5xl justify-between gap-3 border-t border-hairline px-5 py-5 text-sm text-secondary lg:px-8">
          JapsEasy<Link className="hover:underline" to="/credits">{t('credits')}</Link>
        </footer>
      </div>
      <nav aria-label={t('nav')} className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-5 grid-rows-[64px] border-t border-hairline bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden">
        {primary.map(([path, , name, Icon]) => (
          <NavLink key={path} to={path} className={tab}><span className="relative"><Icon size={21} />{name === 'srs' && <span className="absolute -top-2 left-4">{badge}</span>}</span>{name === 'srs' ? 'SRS' : t(name)}</NavLink>
        ))}
        <NavLink to="/settings" className={tab}><Ellipsis size={21} />{t('more')}</NavLink>
      </nav>
    </div>
  )
}
