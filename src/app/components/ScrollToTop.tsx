import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'

export function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleClick = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Volver al inicio"
      className={[
        'fixed bottom-6 left-6 z-50 flex h-11 w-11 items-center justify-center rounded-full',
        'bg-white shadow-lg shadow-black/15 ring-1 ring-black/8',
        'text-[var(--color-forest-green)] transition-all duration-300',
        'hover:bg-[var(--color-forest-green)] hover:text-white hover:scale-105 active:scale-95',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none',
      ].join(' ')}
    >
      <ArrowUp size={18} />
    </button>
  )
}
