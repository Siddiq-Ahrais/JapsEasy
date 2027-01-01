import { useEffect, useState } from 'react'
import { Mic, Send, Square, X } from 'lucide-react'
import { useI18n } from '../../i18n/useI18n'
import type { SpeechInput } from '../../lib/useSpeechInput'

type MicProps = { mic: SpeechInput, disabled?: boolean }

export function MicButton({ mic, label, disabled }: MicProps & { label: 'micSpeak' | 'micStart' | 'micTest' }) {
  const { t } = useI18n()
  if (mic.phase !== 'idle' && !mic.listening) return null
  return (
    <button
      type="button" aria-pressed={mic.listening}
      title={mic.blocked && t(mic.blocked)}
      disabled={!mic.listening && (disabled || !!mic.blocked)}
      onClick={mic.listening ? mic.stop : mic.begin}
      className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-semibold disabled:opacity-60 ${
        mic.listening ? 'border-vermilion bg-vermilion text-surface' : 'border-hairline bg-surface text-ink hover:border-indigo'
      }`}
    >
      {mic.listening ? <Square size={15} /> : <Mic size={15} />}
      {t(mic.listening ? 'micStop' : mic.cloud && !mic.blocked ? 'micRecord' : label, { seconds: mic.maxSeconds })}
    </button>
  )
}

function RecordingTime({ seconds }: { seconds: number }) {
  const { t } = useI18n()
  const [left, setLeft] = useState(seconds)
  useEffect(() => {
    const timer = setInterval(() => setLeft(n => Math.max(0, n - 1)), 1000)
    return () => clearInterval(timer)
  }, [])
  return <span className="tabular-nums">{t('micRecording', { seconds: left })}</span>
}

export function MicFeedback({ mic, disabled }: MicProps) {
  const { t } = useI18n()
  const { phase, error, blocked, preview } = mic
  const notice = blocked ?? error
  if (phase === 'idle' && !notice && !mic.fallback) return null
  return (
    <div className="min-w-0 space-y-2 rounded-lg border border-hairline bg-subtle p-3 text-sm leading-6">
      <div role="status" className="space-y-1">
        {phase === 'starting' && <p>{t('micStarting')}</p>}
        {phase === 'browser' && <p className="font-semibold text-vermilion">{t('micListening')}</p>}
        {phase === 'recording' && <p className="font-semibold text-vermilion"><RecordingTime seconds={mic.maxSeconds} /></p>}
        {phase === 'processing' && <p>{t('micPreparing')}</p>}
        {phase === 'sending' && <p>{t('micSending')}</p>}
        {mic.interim && <p lang="ja" className="jp-text text-base">{mic.interim}</p>}
        {notice && <p className="text-vermilion">{t(notice)}</p>}
      </div>
      {phase === 'review' && preview && <>
        <audio controls src={preview.url} className="h-10 w-full" aria-label={t('micPreview')} />
        <p>{t('micConsent', { seconds: preview.seconds })}</p>
        {mic.remaining !== undefined && <p className="text-xs text-secondary">{t('micRemaining', { seconds: mic.remaining })}</p>}
      </>}
      <div className="flex flex-wrap items-center gap-3 empty:hidden">
        {phase === 'review' && <button type="button" disabled={disabled || !!blocked || error === 'micQuota' || error === 'micLogin'} onClick={() => void mic.send()}
          className="action"><Send size={15} />{t('micSend')}</button>}
        {phase !== 'idle' && <button type="button" className="text-link min-h-10" onClick={mic.cancel}>
          <X size={15} />{t(phase === 'sending' ? 'micDismiss' : 'micCancel')}
        </button>}
        {mic.fallback && phase === 'idle' && <button type="button" className="text-link min-h-10" onClick={mic.retryBrowser}>
          {t('micBrowserRetry')}
        </button>}
      </div>
    </div>
  )
}
