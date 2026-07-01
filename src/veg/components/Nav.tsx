import { useEffect, useState } from 'react'
import { ShoppingBasket, Menu, X } from 'lucide-react'
import { useCart } from '../cartContext'
import { Brand } from './Brand'

const links = [
  { href: '#tienda', label: 'Tienda' },
  { href: '#canastas', label: 'Canastas' },
  { href: '#valle', label: 'El Valle' },
  { href: '#proceso', label: 'Proceso' },
]

export function Nav() {
  const { count, open } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={[
        'sticky top-0 z-40 transition-all duration-300',
        scrolled
          ? 'bg-vv-cream/92 shadow-[0_6px_24px_rgba(20,40,26,0.08)] backdrop-blur'
          : 'bg-transparent',
      ].join(' ')}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center" aria-label="Sumaq Chakra, inicio">
          <Brand />
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="vv-label text-[0.68rem] text-vv-ink-soft transition-colors hover:text-vv-forest"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={open}
            className="relative flex items-center gap-2 rounded-full bg-vv-forest px-4 py-2.5 text-vv-cream transition-transform hover:-translate-y-0.5"
            aria-label="Abrir canasta"
          >
            <ShoppingBasket size={18} strokeWidth={2} />
            <span className="vv-label text-[0.66rem] hidden sm:inline">Canasta</span>
            {count > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-vv-clay px-1 text-[0.68rem] font-bold text-white">
                {count}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-vv-forest/20 text-vv-forest md:hidden"
            aria-label="Menú"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-vv-forest/10 bg-vv-cream/97 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="vv-label rounded-xl px-3 py-3 text-[0.72rem] text-vv-ink-soft hover:bg-vv-forest/5"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
