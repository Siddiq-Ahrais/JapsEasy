import { useSession } from '../../state/useSession'
import { useEffect, useState } from 'react'
import { WifiOff } from 'lucide-react'
import { useI18n } from '../../i18n/useI18n'

export function OfflineBanner() {
  const [offline, setOffline] = useState(!navigator.onLine)
  const [waiting, setWaiting] = useState(false)
  const { t } = useI18n()
  useEffect(() => {
    const announce = () => setWaiting(true)
    window.addEventListener('japseasy:update', announce)
    const update = () => setOffline(!navigator.onLine)
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
    return () => {
      window.removeEventListener('japseasy:update', announce)
      window.removeEventListener('online', update)
      window.removeEventListener('offline', update)
    }
  }, [])
  const { pendingProgressCount, pendingReviewCount, refreshSession, isSyncing } = useSession()
  const count = pendingProgressCount + pendingReviewCount
  return (offline || waiting || count > 0) && (
    <div role="status" className="flex flex-wrap items-center justify-center gap-2 bg-ochre-soft px-4 py-2 text-sm">
      {offline && <><WifiOff size={16} />{t('offline')}</>}
      {count > 0 && <span className="tabular-nums">{count} {t('queued')}</span>}
      {waiting && <span>{t('workerUpdate')}</span>}
      {!offline && count > 0 && <button className="text-link" disabled={isSyncing} onClick={() => void refreshSession()}>
        {t(isSyncing ? 'syncing' : 'syncNow')}
      </button>}
    </div>
  )
}
