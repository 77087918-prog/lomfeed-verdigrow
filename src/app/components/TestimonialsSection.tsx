import { Star } from 'lucide-react'
import { Reveal } from './Reveal'

type Review = {
  initials: string
  name: string
  role: string
  rating: number
  text: string
  product: string
  color: string
}

const REVIEWS: Review[] = [
  {
    initials: 'MC',
    name: 'María C.',
    role: 'Agricultora, Junín',
    rating: 5,
    text: 'Empecé a usar el humus de Q´omer Allpa en mis lechugas y el cambio fue visible en dos semanas. Las raíces más fuertes y la hoja más brillante. Lo recomiendo a todos mis vecinos.',
    product: 'Humus Premium Q´omer',
    color: 'bg-emerald-100 text-emerald-800',
  },
  {
    initials: 'RP',
    name: 'Ricardo P.',
    role: 'Vivero, Lima',
    rating: 5,
    text: 'Compramos las lombrices para nuestro vermicultor. Llegaron en excelente estado, muy activas. Ahora producimos nuestro propio humus y reducimos costos. Servicio rápido y confiable.',
    product: 'Lombrices rojas californianas',
    color: 'bg-amber-100 text-amber-800',
  },
  {
    initials: 'LP',
    name: 'Lucía P.',
    role: 'Huerto urbano, Miraflores',
    rating: 5,
    text: 'Tengo un huerto en mi terraza en Lima. El saco de 5 kg me duró tres meses y mis tomates dieron el doble. El equipo me asesoró sobre las cantidades. Muy buen trato.',
    product: 'Humus Premium Q´omer',
    color: 'bg-sky-100 text-sky-800',
  },
  {
    initials: 'JA',
    name: 'Jorge A.',
    role: 'Productor orgánico, Arequipa',
    rating: 5,
    text: 'Llevo seis meses trabajando con Q´omer Allpa para mi finca de papas nativas. Los análisis de suelo muestran un incremento real en materia orgánica. Producto con respaldo técnico serio.',
    product: 'Humus Premium Q´omer',
    color: 'bg-violet-100 text-violet-800',
  },
  {
    initials: 'CS',
    name: 'Carla S.',
    role: 'Compostadora doméstica, Cusco',
    rating: 5,
    text: 'Pedí el Pack Iniciador y fue perfecto para comenzar. Las lombrices se adaptaron rápido al clima de Cusco y ya estoy produciendo mi propio humus. La guía de inicio fue muy clara.',
    product: 'Pack Iniciador',
    color: 'bg-rose-100 text-rose-800',
  },
  {
    initials: 'FT',
    name: 'Fernando T.',
    role: 'Ingeniero agrónomo, Huancayo',
    rating: 5,
    text: 'Validé la calidad del humus en laboratorio: los valores de NPK y pH están dentro de los rangos óptimos. Recomiendo esta marca a mis clientes de forma profesional.',
    product: 'Humus Premium Q´omer',
    color: 'bg-teal-100 text-teal-800',
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          size={13}
          className="fill-amber-400 text-amber-400"
        />
      ))}
    </div>
  )
}

export function TestimonialsSection() {
  const carouselItems = [...REVIEWS, ...REVIEWS]

  return (
    <section
      id="testimonios"
      className="section-padding bg-white px-5 sm:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="section-head mx-auto max-w-3xl text-center" as="section">
          <p className="eyebrow">Testimonios</p>
          <h2 className="section-title">Lo que dicen nuestros clientes</h2>
          <p className="section-subtitle">
            Agricultores, viveristas y jardineros urbanos que ya transformaron
            su suelo con Q´omer Allpa.
          </p>
        </Reveal>

        <Reveal className="mt-10" as="div">
          <div className="overflow-hidden">
            <div className="testimonials-track flex w-max gap-4 pr-4">
              {carouselItems.map((r, i) => (
                <article
                  key={`${r.name}-${i}`}
                  className="w-[320px] shrink-0 rounded-2xl border border-[var(--color-forest-green)]/8 bg-[var(--color-soft-sand)]/30 p-5 transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(15,31,23,0.08)]"
                >
                  <Stars count={r.rating} />

                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    "{r.text}"
                  </p>

                  <span
                    className={`mt-4 inline-block rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${r.color}`}
                  >
                    {r.product}
                  </span>

                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-forest-green)] text-xs font-bold text-white">
                      {r.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[var(--color-forest-green)]">
                        {r.name}
                      </p>
                      <p className="text-xs text-[var(--color-text-secondary)]">
                        {r.role}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Aggregate rating strip */}
        <Reveal className="mt-4 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-[var(--color-forest-green)]/10 bg-[var(--color-soft-sand)]/40 px-6 py-5">
          <div className="flex items-center gap-2">
            <span className="font-heading text-4xl font-bold text-[var(--color-forest-green)]">
              5.0
            </span>
            <div>
              <Stars count={5} />
              <p className="mt-0.5 text-xs text-[var(--color-text-secondary)]">
                Promedio de calificación
              </p>
            </div>
          </div>
          <div className="hidden h-8 w-px bg-[var(--color-forest-green)]/15 sm:block" />
          <p className="text-sm text-[var(--color-text-secondary)]">
            Basado en <strong className="text-[var(--color-forest-green)]">6 reseñas verificadas</strong> de compradores reales en Perú.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
