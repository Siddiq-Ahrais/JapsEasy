import { lazy, Suspense } from 'react'
import { SessionProvider } from './state/SessionContext'
import { BrowserRouter, Link, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { SettingsPage } from './pages/SettingsPage'
import { I18nProvider, useI18n } from './i18n/useI18n'
import { ThemeProvider } from './state/ThemeContext'
import { AppShell } from './components/layout/AppShell'
import { LanguageSwitch } from './components/layout/LanguageSwitch'
import { LessonWorkspacePage } from './pages/LessonWorkspacePage'
import { SrsPage } from './pages/SrsPage'
import { DictionaryPage } from './pages/DictionaryPage'
import { HomePage } from './pages/HomePage'
import { PlacementPage } from './pages/PlacementPage'
import { LevelsPage } from './pages/LevelsPage'
import { LevelDetailPage } from './pages/LevelDetailPage'
import { CreditsPage } from './pages/CreditsPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { LoginPage } from './pages/LoginPage'
import { useSession } from './state/useSession'

const WritingPage = lazy(() => import('./pages/WritingPage').then(m => ({ default: m.WritingPage })))
const DailyDrillPage = lazy(() => import('./pages/DailyDrillPage').then(m => ({ default: m.DailyDrillPage })))

function LazyRoute({ children }: { children: React.ReactNode }) {
  const { t } = useI18n()
  return <Suspense fallback={<p role="status">{t('loading')}</p>}>{children}</Suspense>
}

function RequireAuth() {
  const { isAuthenticated, isLoading } = useSession()
  const { t } = useI18n()
  const location = useLocation()

  if (isLoading) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-canvas text-sm text-secondary">
        {t('loading')}
      </div>
    )
  }
  if (!isAuthenticated) {
    const from = location.pathname + location.search
    return <Navigate to="/login" replace state={{ from: from === '/login' ? '/' : from }} />
  }
  return <Outlet />
}

function PublicCreditsShell() {
  const { t } = useI18n()
  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-hairline bg-canvas px-4 lg:px-8">
        <Link to="/login" className="inline-flex items-center gap-2 text-sm font-semibold text-indigo hover:underline">
          <ArrowLeft size={16} />{t('backToLogin')}
        </Link>
        <LanguageSwitch />
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-7 lg:px-8">
        <CreditsPage />
      </main>
    </div>
  )
}

function CreditsRoute() {
  const { isAuthenticated, isLoading } = useSession()
  const { t } = useI18n()
  if (isLoading) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-canvas text-sm text-secondary">
        {t('loading')}
      </div>
    )
  }
  return isAuthenticated ? <AppShell /> : <PublicCreditsShell />
}

export function App() {
  return (
    <ThemeProvider>
      <SessionProvider>
        <I18nProvider>
          <BrowserRouter>
            <Routes>
              <Route path="login" element={<LoginPage />} />
              <Route path="credits" element={<CreditsRoute />}>
                <Route index element={<CreditsPage />} />
              </Route>
              <Route element={<RequireAuth />}>
                <Route element={<AppShell />}>
                  <Route index element={<HomePage />} />
                  <Route path="levels" element={<LevelsPage />} />
                  <Route path="levels/:jlpt" element={<LevelDetailPage />} />
                  <Route path="placement" element={<PlacementPage />} />
                  <Route path="srs" element={<SrsPage />} />
                  <Route path="dictionary" element={<DictionaryPage />} />
                  <Route path="writing" element={<LazyRoute><WritingPage /></LazyRoute>} />
                  <Route path="daily-drill" element={<LazyRoute><DailyDrillPage /></LazyRoute>} />
                  <Route path="settings" element={<SettingsPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Route>
                <Route path="lessons/:lessonId" element={<LessonWorkspacePage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </I18nProvider>
      </SessionProvider>
    </ThemeProvider>
  )
}
