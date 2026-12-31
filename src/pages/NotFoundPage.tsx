import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/useI18n'

export function NotFoundPage() {
  const { t } = useI18n()
  return (
    <section className="space-y-5 py-10">
      <p className="font-bold text-vermilion tabular-nums">404</p>
      <h1 className="page-title">{t('missing')}</h1>
      <p className="text-secondary">{t('missingNote')}</p>
      <div className="flex gap-5">
        <Link className="action" to="/levels">{t('levels')}</Link>
        <Link className="text-link" to="/">{t('study')}</Link>
      </div>
    </section>
  )
}
