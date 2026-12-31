import { SessionProvider } from './state/SessionContext'
import { useSession } from './state/useSession'
import { BrowserRouter, Link, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { I18nProvider, useI18n } from './i18n/useI18n'
import { ThemeProvider } from './state/ThemeContext'
import { AppShell } from './components/layout/AppShell'
import { LessonShell } from './components/layout/LessonShell'
import { Card } from './components/ui/Card'
import { JlptSeal } from './components/ui/JlptSeal'
import { CreditsPage } from './pages/CreditsPage'
import { NotFoundPage } from './pages/NotFoundPage'

const tracks = [
  ['N5', 'beginner'], ['N4', 'elementary'], ['N3', 'intermediate'],
  ['N2', 'advanced'], ['N1', 'expert'],
] as const

function StudyIndex({ map = false }: { map?: boolean }) {
  const { t } = useI18n()
  const { updatePreferences } = useSession()
  return (
    <section className="mx-auto max-w-3xl">
      <header className="space-y-3 pb-8 pt-3 sm:pt-8">
        <div lang="ja" className="jp-text text-sm font-bold tracking-[0.2em] text-vermilion">日本語会話</div>
        <h1 className="page-title">{t(map ? 'levels' : 'homeTitle')}</h1>
        <p className="max-w-xl leading-7 text-secondary">{t('homeIntro')}</p>
      </header>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="font-bold">{t('choose')}</h2>
        <Link className="text-link" to={map ? '/placement' : '/levels'}>
          {t(map ? 'placement' : 'levels')}<ArrowRight size={16} />
        </Link>
      </div>
      <Card className="divide-y divide-hairline">
        {tracks.map(([level, name]) => (
          <Link key={level} to={'/levels/' + level.toLowerCase()}
            onClick={() => {
              if (level !== 'N2' && level !== 'N1') {
                void updatePreferences({ current_jlpt: level }).catch(() => { /* Keep the local level. */ })
              }
            }}
            className="group flex items-center gap-4 px-4 py-4 first:rounded-t-[10px] last:rounded-b-[10px] hover:bg-indigo-soft sm:px-6 sm:py-5">
            <JlptSeal level={level} />
            <span className="flex flex-1 flex-wrap items-center justify-between gap-1">
              <span className="font-semibold">{t(name)}</span>
              {(level === 'N1' || level === 'N2') && <span className="text-xs text-secondary">{t('roadmap')}</span>}
            </span>
            <ArrowRight size={18} className="text-secondary group-hover:text-indigo" />
          </Link>
        ))}
      </Card>
    </section>
  )
}

type Section = 'placement' | 'srs' | 'dictionary' | 'settings' | 'levels'

function Placeholder({ page }: { page: Section }) {
  const { t } = useI18n()
  const { jlpt } = useParams()
  const track = tracks.find(([level]) => level.toLowerCase() === jlpt)
  if (page === 'levels' && !track) return <Navigate replace to="/levels" />
  const roadmap = jlpt === 'n1' || jlpt === 'n2'
  const reference = page === 'dictionary' || page === 'settings'
  return (
    <section className="max-w-xl space-y-5 py-10">
      <h1 className="page-title flex items-center gap-3">
        {track ? <><JlptSeal level={track[0]} />{t(track[1])}</> : t(page)}
      </h1>
      <p className="leading-7 text-secondary">
        {page === 'levels' ? t(roadmap ? 'roadmapNotice' : 'levelNote') : t(`${page}Note`)}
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
                <Route index element={<StudyIndex />} />
                <Route path="levels" element={<StudyIndex map />} />
                <Route path="levels/:jlpt" element={<Placeholder page="levels" />} />
                <Route path="placement" element={<Placeholder page="placement" />} />
                <Route path="srs" element={<Placeholder page="srs" />} />
                <Route path="dictionary" element={<Placeholder page="dictionary" />} />
                <Route path="settings" element={<Placeholder page="settings" />} />
                <Route path="credits" element={<CreditsPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
              <Route path="lessons/:lessonId" element={<LessonShell />} />
            </Routes>
          </BrowserRouter>
        </I18nProvider>
      </SessionProvider>
    </ThemeProvider>
  )
}
