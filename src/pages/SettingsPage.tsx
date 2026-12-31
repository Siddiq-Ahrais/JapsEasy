import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Download, Volume2 } from 'lucide-react'
import { ByokForm } from '../components/byok/ByokModal'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { SegmentedControl } from '../components/ui/SegmentedControl'
import { useI18n } from '../i18n/useI18n'
import type { MessageKey } from '../i18n/messages'
import { api, ApiFailure } from '../lib/api'
import { audioRates, readChoice, readVoice, rubyModes, saveChoice } from '../lib/storage'
import { getJapaneseVoices, isTtsSupported, speakJapanese, stopSpeaking } from '../lib/tts'
import { useSession } from '../state/useSession'
import { themes, useTheme } from '../state/useTheme'

const field = 'mt-2 block w-full min-w-0 rounded-lg border border-hairline bg-canvas p-2.5 font-normal'
const row = 'flex flex-wrap items-center justify-between gap-2'

function Panel({ title, children }: { title: string, children: ReactNode }) {
  return <Card className="min-w-0 space-y-4 p-4 sm:p-6">
    <h2 className="border-b border-hairline pb-3 text-lg font-bold">{title}</h2>
    {children}
  </Card>
}

function StudyDefaults() {
  const { t, lang, setLang } = useI18n()
  const { theme, setTheme } = useTheme()
  const { activeJlpt, updatePreferences } = useSession()
  const [ruby, setRuby] = useState(() => readChoice('furigana', rubyModes, 'auto'))
  const [romaji, setRomaji] = useState(() => readChoice('romaji', ['off', 'on'] as const, 'off'))
  return <Panel title={t('studyDefaults')}>
    <div className={row}>{t('language')}
      <SegmentedControl label={t('language')} value={lang} onChange={setLang}
        options={[{ value: 'id', label: 'ID' }, { value: 'en', label: 'EN' }]} />
    </div>
    <div className={row}>{t('theme')}
      <SegmentedControl label={t('theme')} value={theme} onChange={setTheme}
        options={themes.map(value => ({ value, label: t(value) + ({ light: ' Washi', dark: ' Sumi', system: '' })[value] }))} />
    </div>
    <div className={row}>JLPT
      <SegmentedControl label="JLPT" value={activeJlpt === 'N4' || activeJlpt === 'N3' ? activeJlpt : 'N5'}
        options={(['N5', 'N4', 'N3'] as const).map(value => ({ value, label: value }))}
        onChange={current_jlpt => void updatePreferences({ current_jlpt }).catch(() => { /* Saved locally. */ })} />
    </div>
    <div className={row}>Furigana
      <SegmentedControl label="Furigana" value={ruby} options={rubyModes.map(value => ({ value, label: t(value) }))}
        onChange={v => { setRuby(v); saveChoice('furigana', v) }} />
    </div>
    <p className="text-xs leading-5 text-secondary">{t('defaultHint')}</p>
    <div className={row}>Romaji
      <SegmentedControl label="Romaji" value={romaji} options={[{ value: 'off', label: t('off') }, { value: 'on', label: t('on') }]}
        onChange={v => { setRomaji(v); saveChoice('romaji', v) }} />
    </div>
  </Panel>
}

function AudioSettings() {
  const { t } = useI18n()
  const [voices, setVoices] = useState(getJapaneseVoices)
  const [voiceURI, setVoice] = useState(readVoice)
  const [speed, setSpeed] = useState<string>(() => readChoice('tts_rate', audioRates, ''))
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    if (!isTtsSupported()) return
    const changed = () => setVoices(getJapaneseVoices())
    speechSynthesis.addEventListener('voiceschanged', changed)
    return () => {
      speechSynthesis.removeEventListener('voiceschanged', changed)
      stopSpeaking()
    }
  }, [])
  return <Panel title={t('audioSettings')}>
    <label className="block font-semibold">{t('voice')}
      <select className={field} disabled={!voices.length} value={voices.some(v => v.voiceURI === voiceURI) ? voiceURI : ''}
        onChange={e => { setVoice(e.target.value); saveChoice('tts_voice', e.target.value) }}>
        <option value="">{t('auto')} · ja-JP</option>
        {voices.map(v => <option key={v.voiceURI} value={v.voiceURI}>{v.name}</option>)}
      </select>
    </label>
    <label className="block font-semibold">{t('speed')}
      <select className={field + ' tabular-nums'} value={speed}
        onChange={e => { setSpeed(e.target.value); saveChoice('tts_rate', e.target.value) }}>
        <option value="">{t('auto')}</option>
        {audioRates.map(rate => <option key={rate} value={rate}>{rate}x</option>)}
      </select>
    </label>
    <Button disabled={!voices.length} onClick={() => {
      setFailed(false)
      speakJapanese('こんにちは、日本語の練習を始めましょう。', { onError: () => setFailed(true) })
    }}><Volume2 size={16} />{t('testVoice')}</Button>
    {(!voices.length || failed) && <p role="status" className="text-secondary">{t('ttsMissing')}</p>}
  </Panel>
}

function recoveryCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  return 'JE' + Array.from(bytes, (byte, index) => (index % 4 ? '' : '-') + alphabet[byte % 32]).join('')
}

function Account() {
  const { t } = useI18n()
  const { user, updatePreferences, recover, isSyncing } = useSession()
  const [draft, setDraft] = useState<string>()
  const [secret, setSecret] = useState('')
  const [visible, setVisible] = useState(false)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState<MessageKey>()
  const handle = (draft ?? user?.handle ?? '').trim()
  const disabled = busy || isSyncing || handle.length < 2
  async function submit(action: 'save' | 'upgrade' | 'restore') {
    setBusy(true)
    setNotice(undefined)
    try {
      if (action === 'save') {
        await updatePreferences({ handle })
        setNotice('savedHandle')
      } else {
        await recover(action, handle, secret)
        setSecret('')
        setVisible(false)
        setNotice(action === 'restore' ? 'recovered' : 'upgraded')
      }
      setDraft(undefined)
    } catch (error) {
      const status = error instanceof ApiFailure ? error.status : 0
      setNotice(status === 409 ? 'handleConflict' : status === 401 ? 'badRecovery' :
        status === 503 && action !== 'save' ? 'recoveryMissing' : status === 400 ? 'badRecovery' : 'saveError')
    } finally {
      setBusy(false)
    }
  }
  return <Panel title={t('profile')}>
    <form className="space-y-3" onSubmit={e => { e.preventDefault(); if (!disabled) void submit('save') }}>
      <label className="block font-semibold">{t('handle')}
        <input name="handle" autoComplete="username" className={field} required minLength={2} maxLength={32}
          value={draft ?? user?.handle ?? ''} onChange={e => { setDraft(e.target.value); setNotice(undefined) }} />
      </label>
      <Button type="submit" disabled={disabled || !user || user.handle === handle}>{t('saveHandle')}</Button>
    </form>
    <h3 className="border-t border-hairline pt-4 font-bold">{t('recovery')}</h3>
    <p className="text-secondary">{t('recoveryHelp')}</p>
    <label className="block font-semibold">{t('passphrase')}
      <input name="recovery" className={field} autoComplete="off" spellCheck={false} type={visible ? 'text' : 'password'}
        minLength={12} maxLength={128} value={secret} onChange={e => setSecret(e.target.value)} />
    </label>
    <div className={row}>
      <button className="text-link" onClick={() => { setVisible(true); setSecret(recoveryCode()) }}>{t('generate')}</button>
      <button className="text-link" aria-pressed={visible} onClick={() => setVisible(!visible)}>{t(visible ? 'hide' : 'show')}</button>
    </div>
    <div className={row}>
      <Button disabled={disabled || !user || secret.length < 12} onClick={() => void submit('upgrade')}>
        {t(user?.has_recovery_upgrade ? 'renew' : 'upgrade')}
      </Button>
      <button className="text-link disabled:opacity-50" disabled={disabled || secret.length < 12}
        onClick={() => void submit('restore')}>{t('restore')}</button>
    </div>
    {notice && <p role="status" className="font-medium">{t(notice)}</p>}
  </Panel>
}

function OfflineData() {
  const { t } = useI18n()
  const { pendingProgressCount, pendingReviewCount, refreshSession, isApiOffline, isSyncing } = useSession()
  const [worker, setWorker] = useState<MessageKey>('loading')
  const [exportNotice, setExportNotice] = useState<MessageKey>()
  const [checked, setChecked] = useState(false)
  useEffect(() => {
    let live = true
    async function check() {
      try {
        const registration = await navigator.serviceWorker?.getRegistration()
        if (!live) return
        if (!registration) setWorker('workerMissing')
        else {
          await navigator.serviceWorker.ready
          if (live) setWorker(registration.waiting ? 'workerUpdate' : 'workerReady')
        }
      } catch { if (live) setWorker('workerMissing') }
    }
    void check()
    window.addEventListener('japseasy:worker', check)
    return () => { live = false; window.removeEventListener('japseasy:worker', check) }
  }, [])

  async function exportCards() {
    try {
      const { items, total_count } = await api.getSrsItems({ limit: 200 })
      if (!items.length) return setExportNotice('noCards')
      const link = document.createElement('a')
      link.href = URL.createObjectURL(new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' }))
      link.download = 'japseasy-srs-export.json'
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 1000)
      setExportNotice(items.length < total_count ? 'exportLimit' : undefined)
    } catch { setExportNotice('exportError') }
  }

  return <Panel title={t('offlineData')}>
    <dl className="space-y-2 tabular-nums">
      <div className={row}><dt>{t('worker')}</dt><dd role="status">{t(worker)}</dd></div>
      <div className={row}><dt>{t('pendingSteps')}</dt><dd>{pendingProgressCount}</dd></div>
      <div className={row}><dt>{t('pendingReviews')}</dt><dd>{pendingReviewCount}</dd></div>
    </dl>
    <Button disabled={isSyncing} onClick={() => void refreshSession().then(() => setChecked(true))}>
      {t(isSyncing ? 'syncing' : 'syncPending')}
    </Button>
    {checked && !isSyncing && <p role="status">{t(isApiOffline || pendingProgressCount || pendingReviewCount ? 'syncFailed' : 'synced')}</p>}
    <div><button className="text-link" onClick={exportCards}><Download size={16} />{t('exportCards')}</button></div>
    {exportNotice && <p role="status" className="text-secondary">{t(exportNotice)}</p>}
    <Link to="/credits" className="text-link">{t('credits')}<ArrowRight size={16} /></Link>
  </Panel>
}

export function SettingsPage() {
  const { t } = useI18n()
  return <section className="space-y-6">
    <h1 className="page-title">{t('settings')}</h1>
    <div className="grid items-start gap-5 text-sm leading-6 md:grid-cols-2">
      <div className="min-w-0 space-y-5">
        <StudyDefaults />
        <AudioSettings />
        <Panel title={'BYOK · ' + t('keyManage')}><ByokForm /></Panel>
      </div>
      <div className="min-w-0 space-y-5">
        <Account />
        <OfflineData />
      </div>
    </div>
  </section>
}
