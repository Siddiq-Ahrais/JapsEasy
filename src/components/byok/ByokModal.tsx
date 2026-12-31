import { useState } from 'react'
import { clearByok, providers, saveByok, useByokProvider } from '../../lib/byok'
import type { ByokProvider } from '../../types/api'
import { useI18n } from '../../i18n/useI18n'
import { Button } from '../ui/Button'
import { Modal } from '../ui/Modal'

export function ByokModal({ onClose }: { onClose: () => void }) {
  const { t } = useI18n()
  return <Modal open title={t('keyManage')} onClose={onClose}><ByokForm onClose={onClose} /></Modal>
}

export function ByokForm({ onClose }: { onClose?: () => void }) {
  const { t } = useI18n()
  const current = useByokProvider()
  const [provider, setProvider] = useState<ByokProvider>(current ?? 'gemini')
  const [apiKey, setKey] = useState('')
  const [visible, setVisible] = useState(false)
  const [failed, setFailed] = useState(false)

  function finish(ok: boolean) {
    setFailed(!ok)
    if (ok) {
      setVisible(false)
      setKey('')
      onClose?.()
    }
  }

  return (
    <form className="space-y-4 text-sm" autoComplete="off" onSubmit={event => {
      event.preventDefault()
      finish(saveByok({ provider, apiKey: apiKey.trim() }))
    }}>
      {current && <p role="status" className="font-semibold text-indigo">{t('byokActive')} · {providers[current]}</p>}
      <label className="block font-semibold">{t('provider')}
        <select className="mt-2 block w-full rounded-lg border border-hairline bg-surface p-3"
          value={provider} onChange={e => { setProvider(e.target.value as ByokProvider); setKey('') }}>
          {Object.entries(providers).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </select>
      </label>
      <div>
        <label htmlFor="byok-input" className="font-semibold">API key</label>
        <div className="mt-2 flex items-center gap-2">
          <input id="byok-input" type={visible ? 'text' : 'password'} autoComplete="off" spellCheck={false}
            required maxLength={512} value={apiKey} onChange={e => setKey(e.target.value)}
            className="min-w-0 flex-1 rounded-lg border border-hairline bg-surface p-3" />
          <button type="button" className="text-link" aria-pressed={visible}
            onClick={() => setVisible(!visible)}>{t(visible ? 'hide' : 'show')}</button>
        </div>
      </div>
      <p className="leading-6 text-secondary">{t('keyNotice')} {t('keyUsage')}</p>
      {failed && <p role="alert" className="text-vermilion">{t('keyError')}</p>}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button type="submit" disabled={!apiKey.trim()}>{t('saveKey')}</Button>
        {current && <button type="button" className="font-semibold text-vermilion"
          onClick={() => finish(clearByok())}>{t('removeKey')}</button>}
      </div>
    </form>
  )
}
