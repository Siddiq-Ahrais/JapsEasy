import { SessionProvider } from './state/SessionContext'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SettingsPage } from './pages/SettingsPage'
import { I18nProvider } from './i18n/useI18n'
import { ThemeProvider } from './state/ThemeContext'
import { AppShell } from './components/layout/AppShell'
import { LessonWorkspacePage } from './pages/LessonWorkspacePage'
import { SrsPage } from './pages/SrsPage'
import { DictionaryPage } from './pages/DictionaryPage'
import { HomePage } from './pages/HomePage'
import { PlacementPage } from './pages/PlacementPage'
import { LevelsPage } from './pages/LevelsPage'
import { LevelDetailPage } from './pages/LevelDetailPage'
import { CreditsPage } from './pages/CreditsPage'
import { NotFoundPage } from './pages/NotFoundPage'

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
                <Route path="srs" element={<SrsPage />} />
                <Route path="dictionary" element={<DictionaryPage />} />
                <Route path="settings" element={<SettingsPage />} />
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
