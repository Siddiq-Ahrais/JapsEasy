import { useState } from 'react'
import { KeyRound } from 'lucide-react'
import { useI18n } from '../../i18n/useI18n'
import { useSession } from '../../state/useSession'
import { providers, useByokProvider } from '../../lib/byok'
import { ByokModal } from '../byok/ByokModal'

export function QuotaBar() {
  const { t } = useI18n()
  const { quota, isApiOffline } = useSession()
  const provider = useByokProvider()
  const [open, setOpen] = useState(false)
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
      {provider
        ? <strong className="rounded-lg bg-indigo-soft px-3 py-2 text-indigo">{t('byokActive')} · {providers[provider]}</strong>
        : <span className="text-secondary"><b className="tabular-nums">{quota && !isApiOffline
          ? `${quota.ai_turns_remaining} / ${quota.ai_turns_limit}` : '—'}</b> {t('dailyTurns')}</span>}
      <button className="text-link min-h-10" onClick={() => setOpen(true)}><KeyRound size={16} />{t('keyManage')}</button>
      {open && <ByokModal onClose={() => setOpen(false)} />}
    </div>
  )
}
