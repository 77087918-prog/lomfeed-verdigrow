import { Leaf, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'productos', label: 'Productos' },
  { id: 'proceso', label: 'Proceso' },
  { id: 'contacto', label: 'Contacto' },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('inicio')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
    }

    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_ITEMS.map(({ id }) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]) {
          setActive(visible[0].target.id)
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] },
    )

    sections.forEach((section) => observer.observe(section as Element))
    return () => observer.disconnect()
  }, [])

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id)
    if (!target) {
      return
    }

    const offset = 76
    const top = target.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({ top, behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <>
      {/* Skip-to-content link — visually hidden, visible on keyboard focus */}
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[200] -translate-y-20 rounded-lg bg-[var(--color-forest-green)] px-4 py-2 text-sm font-bold text-white transition-transform focus:translate-y-0 focus:outline-2 focus:outline-[var(--color-warm-earth)]"
      >
        Ir al contenido principal
      </a>

      <header
        className={[
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          scrolled
            ? 'border-b border-black/5 bg-white/78 shadow-[0_10px_30px_rgba(11,28,20,0.10)] backdrop-blur-xl'
            : 'bg-transparent',
        ].join(' ')}
      >
      <nav className="mx-auto flex h-20 max-w-[1200px] items-center justify-between px-5 md:px-8">
        <button
          type="button"
          onClick={() => scrollToSection('inicio')}
          className="font-heading inline-flex items-center gap-2 text-lg font-bold tracking-tight text-[var(--color-forest-green)]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-forest-green)]">
            <Leaf size={15} className="text-white" />
          </span>
          LomFeed & VerdiGrow
        </button>

        <ul className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={[
                  'relative text-sm font-semibold transition-all duration-200 hover:text-[var(--color-warm-earth)]',
                  active === item.id
                    ? 'text-[var(--color-warm-earth)] after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-[var(--color-warm-earth)] after:content-[""]'
                    : 'text-[var(--color-forest-green)]',
                ].join(' ')}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <button
            type="button"
            onClick={() => scrollToSection('contacto')}
            className="btn-primary"
          >
            Consulta B2B
          </button>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-[var(--color-forest-green)] md:hidden"
          onClick={() => setOpen((current) => !current)}
          aria-label="Abrir menu"
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-black/10 bg-white px-5 py-4 md:hidden">
          <ul className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="w-full rounded-md px-2 py-2 text-left text-sm font-semibold text-[var(--color-forest-green)]"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => scrollToSection('contacto')}
            className="btn-primary mt-4 w-full"
          >
            Consulta B2B
          </button>
        </div>
      )}
    </header>
    </>
  )
}
