import { MessageCircle, X } from 'lucide-react'
import { useState } from 'react'

export function ContactFab() {
  const [expanded, setExpanded] = useState(false)

  const scrollToContact = () => {
    const target = document.getElementById('contacto')
    if (!target) return
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 76, behavior: 'smooth' })
    setExpanded(false)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 hidden flex-col items-end gap-3 md:flex">
      {expanded && (
        <div className="animate-[fadeInUp_0.2s_ease] rounded-2xl bg-white px-5 py-4 shadow-2xl shadow-black/20 ring-1 ring-black/8">
          <p className="mb-1 text-sm font-semibold text-[var(--color-forest-green)]">
            ¿Listo para una consulta?
          </p>
          <p className="mb-4 text-xs text-[var(--color-text-secondary)]">
            Completá el formulario B2B y<br />te respondemos en menos de 24 h.
          </p>
          <button
            type="button"
            onClick={scrollToContact}
            className="w-full rounded-xl bg-[var(--color-forest-green)] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Ir al formulario
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-label={expanded ? 'Cerrar consulta rápida' : 'Consulta rápida B2B'}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-forest-green)] shadow-xl shadow-[var(--color-forest-green)]/40 transition-all duration-200 hover:scale-105 active:scale-95"
      >
        {expanded ? (
          <X size={20} className="text-white" />
        ) : (
          <MessageCircle size={22} className="text-white" />
        )}
      </button>
    </div>
  )
}
