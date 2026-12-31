import { ArrowUpRight } from 'lucide-react'
import { CREDITS_DISCLOSURES as copy, OFFICIAL_EXTERNAL_RESOURCES, OPEN_DATA_CREDITS, type CreditEntry } from '../data/credits'
import { useI18n } from '../i18n/useI18n'
import { Card } from '../components/ui/Card'

function External({ href, children }: { href: string, children: string }) {
  return (
    <a className="text-link" target="_blank" rel="noopener noreferrer" href={href}>
      {children}<ArrowUpRight size={15} aria-hidden />
    </a>
  )
}

function Source({ entry }: { entry: CreditEntry }) {
  const { t, lang } = useI18n()
  const official = entry.phase === 'Official Outbound Reference'
  const extra = entry.id === 'edrdg-kanjidic2' ? OPEN_DATA_CREDITS[0].extraLinks : entry.extraLinks
  const phase = entry.phase.split(' ')[0]
  return (
    <article id={entry.id} className="grid gap-4 border-t border-hairline py-7 md:grid-cols-[30%_1fr] md:gap-8">
      <div className="space-y-2">
        {!official && <p className="eyebrow">{phase} · {t(phase === 'MVP' ? 'active' : 'planned')}</p>}
        <h3 className="text-lg leading-snug font-bold [overflow-wrap:anywhere]">
          <External href={entry.projectUrl}>{entry.name}</External>
        </h3>
        <p className="text-sm text-secondary">{entry.authorOrOrg}</p>
      </div>
      <div className="space-y-4">
        <p>{entry[`attribution_${lang}`]}</p>
        <div className="flex flex-wrap gap-x-5 gap-y-3">
          <External href={entry.licenseUrl}>{entry.licenseName}</External>
          {extra?.map(link => <External key={link.url} href={link.url}>{link[`label_${lang}`]}</External>)}
        </div>
      </div>
    </article>
  )
}

export function CreditsPage() {
  const { t, lang } = useI18n()
  return (
    <div className="space-y-10 text-[15px] leading-7">
      <header className="space-y-3">
        <p className="eyebrow">{t('credits')}</p>
        <h1 className="page-title max-w-2xl">{copy[`pageTitle_${lang}`]}</h1>
      </header>
      <Card className="grid divide-y divide-hairline md:grid-cols-2 md:divide-x md:divide-y-0">
        <section className="p-5">
          <h2 className="mb-2 font-bold">{t('original')}</h2>
          <p className="text-secondary">{copy[`originalContentNotice_${lang}`]}</p>
        </section>
        <section className="p-5">
          <h2 className="mb-2 font-bold">{t('ai')}</h2>
          <p className="text-secondary">{copy[`aiDisclaimer_${lang}`]}</p>
        </section>
      </Card>
      <section>
        <h2 className="mb-4 text-2xl font-bold">{t('sources')}</h2>
        {OPEN_DATA_CREDITS.map(entry => <Source key={entry.id} entry={entry} />)}
      </section>
      <section>
        <h2 className="mb-4 text-2xl font-bold">{t('official')}</h2>
        <p className="mb-6">{copy[`japanFoundationNonAffiliation_${lang}`]}</p>
        {OFFICIAL_EXTERNAL_RESOURCES.map(entry => <Source key={entry.id} entry={entry} />)}
      </section>
    </div>
  )
}
