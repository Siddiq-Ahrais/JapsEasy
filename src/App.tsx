import { SessionProvider } from './state/SessionContext'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { I18nProvider, useI18n } from './i18n/useI18n'
import { ThemeProvider } from './state/ThemeContext'
import { AppShell } from './components/layout/AppShell'
import { LessonWorkspacePage } from './pages/LessonWorkspacePage'
import { DictionaryPage } from './pages/DictionaryPage'
import { HomePage } from './pages/HomePage'
import { PlacementPage } from './pages/PlacementPage'
import { LevelsPage } from './pages/LevelsPage'
import { LevelDetailPage } from './pages/LevelDetailPage'
import { CreditsPage } from './pages/CreditsPage'
import { NotFoundPage } from './pages/NotFoundPage'

function Placeholder({ page }: { page: 'srs' | 'settings' }) {
  const { t } = useI18n()
  const reference = page === 'settings'
  return (
    <section className="max-w-xl space-y-5 py-10">
      <h1 className="page-title flex items-center gap-3">
        {t(page)}
      </h1>
      <p className="leading-7 text-secondary">
        {t(`${page}Note`)}
      </p>
      <Link to={reference ? '/credits' : '/levels'} className="text-link">
        {t(reference ? 'credits' : 'levels')}<ArrowRight size={16} />
      </Link>
    </section>
  )
}

export function App() {
  return (
    <ThemeProvider>
      <SessionProvider>
        <I18nProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<AppShell />}>
                <Route index element={<HomePage />} />
                <Route path="levels" element={<LevelsPage />} />
                <Route path="levels/:jlpt" element={<LevelDetailPage />} />
                <Route path="placement" element={<PlacementPage />} />
                <Route path="srs" element={<Placeholder page="srs" />} />
                <Route path="dictionary" element={<DictionaryPage />} />
                <Route path="settings" element={<Placeholder page="settings" />} />
                <Route path="credits" element={<CreditsPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
              <Route path="lessons/:lessonId" element={<LessonWorkspacePage />} />
            </Routes>
          </BrowserRouter>
        </I18nProvider>
      </SessionProvider>
    </ThemeProvider>
  )
}
