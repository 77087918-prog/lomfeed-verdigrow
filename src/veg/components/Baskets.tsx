import { Check } from 'lucide-react'
import { baskets, type Basket } from '../data'
import { formatSoles, useCart } from '../cartContext'
import { Reveal } from './Reveal'

const accentClasses: Record<Basket['accent'], { ring: string; dot: string; text: string }> = {
  forest: { ring: 'ring-vv-forest/15', dot: 'bg-vv-forest', text: 'text-vv-forest' },
  clay: { ring: 'ring-vv-clay/25', dot: 'bg-vv-clay', text: 'text-vv-clay-deep' },
  purple: { ring: 'ring-vv-purple/20', dot: 'bg-vv-purple', text: 'text-vv-purple' },
}

export function Baskets() {
  const { add } = useCart()

  return (
    <section id="canastas" className="vv-section vv-weave bg-vv-sand/50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="vv-label text-vv-clay">Suscripción semanal</span>
          <h2 className="vv-h2 mt-3">Elige tu canasta del valle</h2>
          <p className="vv-lead mt-4">
            Recibe cada semana una selección de temporada, curada por nuestros agricultores.
            Cancela o pausa cuando quieras, sin ataduras.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {baskets.map((basket, index) => {
            const accent = accentClasses[basket.accent]
            return (
              <Reveal key={basket.id} delay={index * 110} as="article">
                <div
                  className={[
                    'relative flex h-full flex-col rounded-3xl bg-white p-8 ring-1 transition-transform duration-300 hover:-translate-y-1.5',
                    accent.ring,
                    basket.featured ? 'shadow-[0_28px_60px_rgba(165,70,42,0.18)] md:-mt-4 md:mb-4' : 'shadow-[0_12px_30px_rgba(20,40,26,0.08)]',
                  ].join(' ')}
                >
                  {basket.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-vv-clay px-4 py-1 vv-label text-[0.58rem] text-white">
                      La más pedida
                    </span>
                  )}

                  <h3 className="vv-display text-2xl font-semibold text-vv-forest-deep">
                    {basket.name}
                  </h3>
                  <p className="vv-label mt-1 text-[0.6rem] text-vv-ink-soft">
                    Para {basket.serves}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className={['vv-display text-4xl font-semibold', accent.text].join(' ')}>
                      {formatSoles(basket.price)}
                    </span>
                    <span className="text-sm text-vv-ink-soft">/ {basket.cadence}</span>
                  </div>

                  <ul className="mt-7 flex-1 space-y-3">
                    {basket.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-vv-ink">
                        <span
                          className={[
                            'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white',
                            accent.dot,
                          ].join(' ')}
                        >
                          <Check size={12} strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() =>
                      add({
                        id: `canasta-${basket.id}`,
                        name: basket.name,
                        category: 'Andinos',
                        price: basket.price,
                        unit: basket.cadence,
                        image:
                          'https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=600&q=80',
                        note: 'Suscripción semanal',
                      })
                    }
                    className={[
                      'vv-btn mt-8 w-full',
                      basket.featured ? 'vv-btn-clay' : 'vv-btn-solid',
                    ].join(' ')}
                  >
                    Suscribirme
                  </button>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
