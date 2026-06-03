import { Reveal } from './Reveal'

const TEAM = [
  {
    name: 'Rodriguez Escobedo Paola Berenice',
    role: 'Impacto Social',
    spec: 'Gestión social y vinculación comunitaria · Economía circular en Cusco',
    photo:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face&auto=format',
    delay: 0,
  },
  {
    name: 'Cespedes Galiano Absalón',
    role: 'Marketing',
    spec: 'Estrategia digital y posicionamiento de marca · Mercados agroecológicos andinos',
    photo:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face&auto=format',
    delay: 80,
  },
  {
    name: 'Quispe Palomino Sara Mercedes',
    role: 'Finanzas',
    spec: 'Gestión financiera y modelos de negocio sostenible · Emprendimiento rural',
    photo:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face&auto=format',
    delay: 160,
  },
  {
    name: 'Corrales Juarez Luis Enrique',
    role: 'Operaciones',
    spec: 'Producción de humus y lombricompost · Control de calidad y logística',
    photo:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face&auto=format',
    delay: 240,
  },
]

export function TeamSection() {
  return (
    <section className="section-padding bg-white px-5 sm:px-8">
      <div className="mx-auto max-w-[1200px]">
        {/* Header */}
        <Reveal className="mb-[var(--space-section-head-margin)] text-center">
          <p className="eyebrow mb-[var(--space-section-title-gap)]">Quiénes Somos</p>
          <h2 className="font-heading text-3xl font-bold leading-tight text-[var(--color-forest-green)] md:text-4xl">
            El equipo detrás del producto
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[var(--color-text-secondary)] md:text-base">
            Investigadores, ingenieros y especialistas comprometidos con la economía circular desde la Universidad Continental.
          </p>
        </Reveal>

        {/* Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((member) => (
            <Reveal key={member.name} delay={member.delay}>
              <div className="group flex flex-col items-center rounded-2xl border border-[var(--color-forest-green)]/8 bg-[var(--color-soft-sand)]/30 p-6 text-center transition-shadow duration-300 hover:shadow-md hover:shadow-[var(--color-forest-green)]/10">
                {/* Photo */}
                <div className="mb-4 h-24 w-24 overflow-hidden rounded-full ring-2 ring-[var(--color-forest-green)]/15 ring-offset-2 transition-all duration-300 group-hover:ring-[var(--color-forest-green)]/40">
                  <img
                    src={member.photo}
                    alt={member.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      const t = e.currentTarget
                      t.style.display = 'none'
                      const parent = t.parentElement
                      if (parent) {
                        parent.innerHTML = `<div class="flex h-full w-full items-center justify-center bg-[var(--color-forest-green)]/10 text-2xl font-bold text-[var(--color-forest-green)]">${member.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}</div>`
                      }
                    }}
                  />
                </div>

                {/* Info */}
                <h3 className="font-heading text-base font-semibold leading-tight text-[var(--color-forest-green)]">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--color-warm-earth)]">
                  {member.role}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                  {member.spec}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
