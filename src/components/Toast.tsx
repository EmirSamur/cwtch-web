import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Toast, ToastKind } from '../interfaces'

interface ToastContextValue {
  notify: (message: string, kind?: ToastKind) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

let nextId = 1

/** İşlem sonrası kısa bildirimler: "İlan yayınlandı", "İlan silindi" vb. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const notify = useCallback((message: string, kind: ToastKind = 'success') => {
    const id = nextId++
    setToasts((t) => [...t, { id, kind, message }])
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3800)
  }, [])

  const value = useMemo(() => ({ notify }), [notify])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex flex-col items-center gap-2 px-4"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            role={t.kind === 'error' ? 'alert' : 'status'}
            className={`toast pointer-events-auto flex max-w-md items-center gap-3 rounded-[14px] px-4 py-3 text-[0.95rem] font-medium ${
              t.kind === 'error' ? 'bg-danger text-white' : 'bg-ink text-ground'
            }`}
          >
            <span
              aria-hidden="true"
              className={`size-2.5 shrink-0 rounded-[3px] ${t.kind === 'error' ? 'bg-white' : 'bg-aqua'}`}
            />
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useToast = () => {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast, ToastProvider içinde kullanılmalı')
  return ctx
}
