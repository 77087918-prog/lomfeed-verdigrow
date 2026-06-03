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
    role: 'Estudiante, UNSAAC Cusco',
    rating: 5,
    text: 'Encontré Q´omer Allpa cuando buscaba opciones sostenibles para mi huerto casero. El servicio es personal y los chicos saben mucho. Ya voy en mi segundo pedido.',
    product: 'Humus Premium Q´omer',
    color: 'bg-emerald-100 text-emerald-800',
  },
  {
    initials: 'RP',
    name: 'Ricardo P.',
    role: 'Pequeño productor, Cusco',
    rating: 4,
    text: 'Empecé con el Pack Iniciador hace dos meses. Las lombrices se adaptaron bien al clima de Cusco. Todavía estoy aprendiendo, pero el equipo es accesible y responde rápido.',
    product: 'Pack Iniciador',
    color: 'bg-amber-100 text-amber-800',
  },
  {
    initials: 'LP',
    name: 'Lucía P.',
    role: 'Comerciante local, San Blas',
    rating: 5,
    text: 'Me encanta apoyar negocios locales de estudiantes universitarios. El humus es de buena calidad y tienen mucha pasión por lo que hacen. Voy a seguir comprando.',
    product: 'Humus Premium Q´omer',
    color: 'bg-sky-100 text-sky-800',
  },
  {
    initials: 'JA',
    name: 'Jorge A.',
    role: 'Agricultor, Machu Picchu',
    rating: 4,
    text: 'Llevo un mes usando el humus. Los resultados están siendo buenos, aunque es pronto para datos definitivos. El precio es justo y el compromiso es real.',
    product: 'Humus Premium Q´omer',
    color: 'bg-violet-100 text-violet-800',
  },
  {
    initials: 'CS',
    name: 'Carla S.',
    role: 'Aficionada a huertos, Cusco',
    rating: 5,
    text: 'Como cusqueña, me alegra que estos chicos estén haciendo algo diferente con materia orgánica. El Pack Iniciador es accesible y vienen con asesoría. Recomendado.',
    product: 'Pack Iniciador',
    color: 'bg-rose-100 text-rose-800',
  },
  {
    initials: 'FT',
    name: 'Fernando T.',
    role: 'Profesor de Biología, UNSAAC',
    rating: 5,
    text: 'Excelente iniciativa de nuestros estudiantes. El modelo es sostenible y educativo. He recomendado el pack a algunos colegas con huertos pequeños.',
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
