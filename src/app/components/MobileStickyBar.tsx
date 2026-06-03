import { ShoppingBag } from 'lucide-react'
import { useEffect, useState } from 'react'

export function MobileStickyBar({ onGoToStore }: { onGoToStore: () => void }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={[
        'fixed inset-x-0 bottom-0 z-40 md:hidden transition-transform duration-300',
        visible ? 'translate-y-0' : 'translate-y-full',
      ].join(' ')}
    >
      <div className="flex items-center gap-3 border-t border-black/8 bg-white/95 px-4 pb-safe py-3 backdrop-blur-md">
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-semibold text-[var(--color-forest-green)]">
            Q´omer Allpa
          </p>
          <p className="truncate text-[11px] text-[var(--color-text-secondary)]">
            Tienda activa · Atención en 24 h
          </p>
        </div>
        <button
          type="button"
          onClick={onGoToStore}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[var(--color-forest-green)] px-4 py-2.5 text-sm font-bold text-white"
        >
          <ShoppingBag size={14} /> Comprar
        </button>
      </div>
    </div>
  )
}
