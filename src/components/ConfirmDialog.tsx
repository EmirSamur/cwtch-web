import { useEffect, useRef } from 'react'

interface Props {
  open: boolean
  title: string
  text: string
  confirmLabel: string
  onConfirm: () => void
  onCancel: () => void
}

/** Silme gibi geri alınamayan işlemler için onay penceresi (yerleşik <dialog>). */
export function ConfirmDialog({ open, title, text, confirmLabel, onConfirm, onCancel }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault()
        onCancel()
      }}
      aria-labelledby="confirm-title"
      className="m-auto w-[min(92vw,440px)] rounded-[18px] bg-ground p-0 text-ink backdrop:bg-ink/45"
    >
      <div className="p-6 md:p-8">
        <h2 id="confirm-title" className="t-h3 text-[1.5rem]">
          {title}
        </h2>
        <p className="mt-3 text-muted">{text}</p>
        <div className="mt-8 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button type="button" className="btn btn-ghost" onClick={onCancel} autoFocus>
            Vazgeç
          </button>
          <button type="button" className="btn bg-danger text-white hover:bg-[#82190f]" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  )
}
