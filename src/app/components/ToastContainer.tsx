import { CheckCircle2, Leaf, Package } from 'lucide-react'
import { useToastState } from '../hooks/useToast'

export function ToastContainer() {
  const toasts = useToastState()

  const getToastIcon = (icon: 'check' | 'leaf' | 'package') => {
    if (icon === 'leaf') return <Leaf size={16} />
    if (icon === 'package') return <Package size={16} />
    return <CheckCircle2 size={16} />
  }

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-6 right-5 z-[9999] flex flex-col items-end gap-2.5 sm:right-6"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="toast-slide-in flex items-center gap-2.5 rounded-2xl bg-[var(--color-forest-green)] px-4 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(10,26,18,0.25)]"
        >
          <span className="text-base leading-none">{getToastIcon(t.icon)}</span>
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  )
}
