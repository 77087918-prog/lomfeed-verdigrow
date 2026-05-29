import { ArrowRight, CalendarCheck2 } from 'lucide-react'
import { Reveal } from './Reveal'

export function FinalCtaSection() {
  const goToContact = () => {
    const target = document.getElementById('contacto')
    if (!target) {
      return
    }

    const offset = 76
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - offset,
      behavior: 'smooth',
    })
  }

  return (
    <section className="px-5 pb-8 pt-3 sm:px-8">
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="final-cta-wrap">
          <div>
            <p className="eyebrow mb-3 text-[var(--color-soft-sand)]/85">Siguiente Paso Comercial</p>
            <h2 className="font-heading text-3xl font-bold leading-[1.15] text-white md:text-[2.2rem]">
              Solicite una Reunión Técnica con Nuestro Equipo B2B
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 md:text-base">
              Diseñamos propuestas de suministro según su operación, capacidad y objetivos de sostenibilidad.
            </p>
          </div>

          <div className="flex flex-col items-stretch gap-3 sm:flex-row">
            <button type="button" className="cta-btn-main" onClick={goToContact}>
              Agendar Reunión <CalendarCheck2 size={17} />
            </button>
            <button type="button" className="cta-btn-alt" onClick={goToContact}>
              Solicitar Cotización <ArrowRight size={17} />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
