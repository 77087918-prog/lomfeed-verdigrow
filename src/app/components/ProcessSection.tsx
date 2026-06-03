import { Factory, Leaf, Package } from 'lucide-react'
import { Reveal } from './Reveal'

const STEPS = [
  {
    icon: Leaf,
    title: 'Recolección Inteligente',
    description:
      'Recuperamos materia orgánica seleccionada del Mercado Vinocanchon Cusco bajo protocolos de trazabilidad y calidad.',
  },
  {
    icon: Factory,
    title: 'Bio-refinado controlado',
    description:
      'Aplicamos técnicas de bio-conversión y estabilización con supervisión técnica para elevar valor agronómico.',
  },
  {
    icon: Package,
    title: 'Tienda y despacho',
    description:
      'Convertimos residuos en productos listos para compra directa y pedidos por volumen con estándares consistentes.',
  },
]

export function ProcessSection() {
  return (
    <section id="proceso" className="section-padding bg-white px-5 sm:px-8">
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="section-head mx-auto max-w-3xl text-center" as="section">
          <p className="eyebrow">Modelo Circular</p>
          <h2 className="section-title">Nuestro proceso de transformación</h2>
          <p className="section-subtitle">
            Conectamos economía circular, ciencia aplicada y ejecución operativa
            para crear recursos ecológicos de alto impacto.
          </p>
        </Reveal>

        <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Connector lines — visible only on lg+ */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[52px] hidden lg:flex"
          >
            <div className="flex w-full items-center px-[calc(50%/3)]">
              <div className="h-px flex-1 border-t-2 border-dashed border-[var(--color-warm-earth)]/30" />
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                className="mx-1 shrink-0 text-[var(--color-warm-earth)]/50"
              >
                <path d="M0 7h12M8 2l6 6-6 6" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div className="h-px flex-1 border-t-2 border-dashed border-[var(--color-warm-earth)]/30" />
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                className="mx-1 shrink-0 text-[var(--color-warm-earth)]/50"
              >
                <path d="M0 7h12M8 2l6 6-6 6" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          {STEPS.map((step, index) => {
            const Icon = step.icon
            return (
              <Reveal key={step.title} delay={index * 140} className="h-full">
                <article className="process-card h-full p-7">
                  <div className="relative mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-[var(--color-soft-sand)]">
                    <Icon size={34} className="text-[var(--color-forest-green)]" />
                    <span className="absolute -right-1 -top-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-warm-earth)] text-xs font-semibold text-white">
                      {index + 1}
                    </span>
                  </div>

                  <h3 className="font-heading mb-3 text-2xl font-semibold text-[var(--color-forest-green)]">
                    {step.title}
                  </h3>
                  <p className="body-copy">{step.description}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
