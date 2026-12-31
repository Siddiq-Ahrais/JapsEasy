import { useEffect, useState } from 'react'
import { WifiOff } from 'lucide-react'
import { useI18n } from '../../i18n/useI18n'

export function OfflineBanner() {
  const [offline, setOffline] = useState(!navigator.onLine)
  const { t } = useI18n()
  useEffect(() => {
    const update = () => setOffline(!navigator.onLine)
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
    return () => {
      window.removeEventListener('online', update)
      window.removeEventListener('offline', update)
    }
  }, [])
  return offline && (
    <div role="status" className="flex items-center justify-center gap-2 bg-ochre-soft px-4 py-2 text-sm">
      <WifiOff size={16} />{t('offline')}
    </div>
  )
}
