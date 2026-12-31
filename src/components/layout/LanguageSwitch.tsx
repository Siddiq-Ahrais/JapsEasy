import { useI18n } from '../../i18n/useI18n'
import { SegmentedControl } from '../ui/SegmentedControl'

export function LanguageSwitch() {
  const { t, lang, setLang } = useI18n()
  return <SegmentedControl label={t('language')} value={lang} onChange={setLang}
    options={[{ value: 'id', label: 'ID' }, { value: 'en', label: 'EN' }]} />
}
