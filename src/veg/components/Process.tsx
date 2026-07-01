import { Reveal } from './Reveal'

const steps = [
  {
    number: '01',
    title: 'Siembra ancestral',
    text: 'Semillas nativas guardadas por generaciones se plantan siguiendo el calendario agrícola andino.',
    image:
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80',
  },
  {
    number: '02',
    title: 'Cosecha al amanecer',
    text: 'Recogemos a mano cuando el rocío aún está sobre las hojas, en su punto exacto de madurez.',
    image:
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80',
  },
  {
    number: '03',
    title: 'Entrega el mismo día',
    text: 'Empacamos en canastas retornables y llevamos tu pedido a la puerta antes del anochecer.',
    image:
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80',
  },
]

export function Process() {
  return (
    <section id="proceso" className="vv-section bg-vv-cream">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-xl">
          <span className="vv-label text-vv-clay">De la chakra a tu mesa</span>
          <h2 className="vv-h2 mt-3">Tres pasos, cero intermediarios</h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 120} as="article" className="group">
              <div className="overflow-hidden rounded-3xl">
                <img
                  src={step.image}
                  alt={step.title}
                  loading="lazy"
                  className="h-60 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-6 flex items-start gap-4">
                <span className="vv-display text-4xl font-semibold text-vv-maize">
                  {step.number}
                </span>
                <div>
                  <h3 className="vv-display text-xl font-semibold text-vv-forest-deep">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-vv-ink-soft">{step.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
