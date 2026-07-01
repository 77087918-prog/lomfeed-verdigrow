import { Sprout, Sun, HandHeart, PackageCheck } from 'lucide-react'
import { Reveal } from './Reveal'

const benefits = [
  {
    icon: Sprout,
    title: 'Orgánico certificado',
    text: 'Sin pesticidas ni fertilizantes sintéticos. Solo compost y biol del propio valle.',
  },
  {
    icon: Sun,
    title: 'Cosecha del día',
    text: 'Recogemos por la mañana y despachamos por la tarde. Frescura que se saborea.',
  },
  {
    icon: HandHeart,
    title: 'Comercio justo',
    text: 'Pagamos un precio digno a 30 familias campesinas del Valle Sagrado.',
  },
  {
    icon: PackageCheck,
    title: 'Empaque sin plástico',
    text: 'Canastas retornables y papel compostable. Cero residuos hacia la Pachamama.',
  },
]

export function Benefits() {
  return (
    <section className="vv-weave border-y border-vv-forest/10 bg-vv-cream">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-px overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit, index) => (
          <Reveal
            key={benefit.title}
            delay={index * 90}
            className="group bg-vv-cream px-7 py-10 transition-colors hover:bg-white"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-vv-forest/8 text-vv-forest transition-colors group-hover:bg-vv-forest group-hover:text-vv-cream">
              <benefit.icon size={22} strokeWidth={1.8} />
            </span>
            <h3 className="vv-display mt-5 text-xl font-semibold text-vv-forest-deep">
              {benefit.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-vv-ink-soft">{benefit.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
