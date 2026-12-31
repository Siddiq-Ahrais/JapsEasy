import { useId, useLayoutEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { useI18n } from '../../i18n/useI18n'

export type DialogProps = { title: string, open: boolean, onClose: () => void, children: ReactNode }

export function Modal({ open, onClose, title, children, drawer = false }: DialogProps & { drawer?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const { t } = useI18n()
  useLayoutEffect(() => {
    const node = dialog.current!
    if (open) node.showModal()
    return () => node.close()
  }, [open])

  const layout = drawer
    ? 'mt-auto ml-auto w-full max-w-none max-h-[85dvh] rounded-t-[10px] lg:h-dvh lg:max-h-none lg:w-md lg:rounded-none'
    : 'm-auto w-[min(28rem,92vw)] rounded-[10px]'
  return (
    <dialog ref={dialog} aria-labelledby={titleId}
      className={`border border-hairline bg-surface text-ink backdrop:bg-black/40 ${layout}`}
      onCancel={event => { event.preventDefault(); onClose() }}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}>
      <div className="min-h-full p-6">
        <header className="mb-5 flex items-center justify-between gap-3">
          <h2 id={titleId} className="text-xl font-bold">{title}</h2>
          <button type="button" aria-label={t('close')} onClick={onClose} className="rounded-lg p-2 hover:bg-subtle">
            <X size={20} />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  )
}
