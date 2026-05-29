import { Award, GraduationCap, Users } from 'lucide-react'
import { ImageWithFallback } from './ImageWithFallback'
import { Reveal } from './Reveal'

const POINTS = [
  {
    icon: GraduationCap,
    text: 'Investigacion aplicada respaldada por la Universidad Continental.',
  },
  {
    icon: Award,
    text: 'Protocolos de calidad y trazabilidad en cada etapa del proceso.',
  },
  {
    icon: Users,
    text: 'Equipo interdisciplinario en agronomia, biotecnologia e ingenieria.',
  },
]

export function AcademicSection() {
  return (
    <section id="academico" className="section-padding bg-[var(--color-soft-sand)] px-5 sm:px-8">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <Reveal as="section">
          <span className="inline-flex rounded-full bg-[var(--color-warm-earth)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-white">
            Respaldo Institucional
          </span>

          <h2 className="section-title mt-5 text-left">Universidad Continental Research</h2>

          <p className="body-copy mt-5">
            LomFeed & VerdiGrow nace como iniciativa de investigacion de la
            Universidad Continental para convertir desechos organicos en recursos
            premium con enfoque de economia circular.
          </p>
          <p className="body-copy mt-4">
            Nuestro modelo integra laboratorio, validacion en campo y ejecucion
            comercial para garantizar soluciones confiables para productores,
            distribuidores e industrias aliadas.
          </p>

          <ul className="mt-7 space-y-4">
            {POINTS.map((point) => {
              const Icon = point.icon
              return (
                <li key={point.text} className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[var(--color-forest-green)]">
                    <Icon size={18} />
                  </span>
                  <span className="body-copy pt-1">{point.text}</span>
                </li>
              )
            })}
          </ul>
        </Reveal>

        <Reveal delay={150}>
          <div className="overflow-hidden rounded-xl shadow-[0_12px_40px_rgba(27,67,50,0.18)]">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=1200&q=80"
              fallback="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80"
              alt="Laboratorio de investigacion"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
