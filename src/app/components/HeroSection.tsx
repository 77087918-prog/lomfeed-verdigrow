import { ArrowRight, FlaskConical, ShieldCheck, Sprout } from 'lucide-react'
import { Reveal } from './Reveal'

export function HeroSection() {
  const goTo = (id: string) => {
    const target = document.getElementById(id)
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
    <section
      id="inicio"
      className="hero-pattern relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 pb-16 pt-28 sm:px-8"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <Reveal className="mx-auto max-w-5xl" as="section">
          <div className="hero-glass rounded-2xl px-6 py-8 text-center sm:px-10 sm:py-10">
            <span className="inline-flex rounded-full bg-[var(--color-forest-green)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white">
              Universidad Continental Research Project
            </span>

            <h1 className="font-heading mt-6 text-4xl font-bold leading-[1.04] tracking-[-0.02em] text-[var(--color-forest-green)] sm:text-5xl lg:text-[3.6rem]">
              De Residuos a Recursos Premium
            </h1>

            <p className="body-copy mx-auto mt-6 max-w-xl text-lg leading-relaxed">
              Transformamos desechos organicos del Mercado Avelino en soluciones
              de alto valor para agricultura y nutricion animal con estandar
              tecnico comercial.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <button
                type="button"
                className="btn-primary inline-flex items-center justify-center gap-2"
                onClick={() => goTo('productos')}
              >
                Explorar Productos <ArrowRight size={16} />
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={() => goTo('proceso')}
              >
                Ver Proceso
              </button>
            </div>

            <div className="mt-8 grid gap-3 text-left sm:grid-cols-3">
              <article className="trust-chip">
                <ShieldCheck size={16} />
                <span>Respaldo universitario verificable</span>
              </article>
              <article className="trust-chip">
                <FlaskConical size={16} />
                <span>Protocolos de bio-refinado controlado</span>
              </article>
              <article className="trust-chip">
                <Sprout size={16} />
                <span>Modelo circular listo para escala B2B</span>
              </article>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
