/** Typographic wordmark logos for partner institutions */

const PARTNERS = [
  {
    label: 'Universidad Continental',
    sub: 'Aliado Académico',
    icon: (
      <svg viewBox="0 0 36 36" className="h-7 w-7 flex-shrink-0" aria-hidden="true">
        <circle cx="18" cy="18" r="17" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M9 24 L18 10 L27 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <line x1="11" y1="20" x2="25" y2="20" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: 'SENASA',
    sub: 'Registro & Trazabilidad',
    icon: (
      <svg viewBox="0 0 36 36" className="h-7 w-7 flex-shrink-0" aria-hidden="true">
        <rect x="3" y="3" width="30" height="30" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 18 l4 4 8-8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: 'Biolatina',
    sub: 'Certificación Orgánica',
    icon: (
      <svg viewBox="0 0 36 36" className="h-7 w-7 flex-shrink-0" aria-hidden="true">
        <circle cx="18" cy="18" r="15" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M18 8 C18 8 10 14 10 20 C10 24.4 13.6 28 18 28 C22.4 28 26 24.4 26 20 C26 14 18 8 18 8Z" fill="currentColor" opacity="0.18" />
        <path d="M18 13 C18 13 13 17 13 21 C13 23.8 15.2 26 18 26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'MIDAGRI',
    sub: 'Marco Regulatorio',
    icon: (
      <svg viewBox="0 0 36 36" className="h-7 w-7 flex-shrink-0" aria-hidden="true">
        <path d="M5 28 L5 16 L18 6 L31 16 L31 28 Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <rect x="14" y="20" width="8" height="8" rx="1" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    label: 'CONCYTEC',
    sub: 'Investigación Aplicada',
    icon: (
      <svg viewBox="0 0 36 36" className="h-7 w-7 flex-shrink-0" aria-hidden="true">
        <circle cx="18" cy="18" r="5" fill="currentColor" opacity="0.25" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="18" cy="18" rx="15" ry="7" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <ellipse cx="18" cy="18" rx="15" ry="7" fill="none" stroke="currentColor" strokeWidth="1.6" transform="rotate(60 18 18)" />
        <ellipse cx="18" cy="18" rx="15" ry="7" fill="none" stroke="currentColor" strokeWidth="1.6" transform="rotate(120 18 18)" />
      </svg>
    ),
  },
  {
    label: 'CITE Agroindustrial',
    sub: 'Centro Tecnológico',
    icon: (
      <svg viewBox="0 0 36 36" className="h-7 w-7 flex-shrink-0" aria-hidden="true">
        <rect x="4" y="10" width="28" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M4 16 L32 16" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="10" cy="13" r="1.5" fill="currentColor" />
        <circle cx="15" cy="13" r="1.5" fill="currentColor" />
        <path d="M12 22 L16 26 M16 22 L12 26" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M20 22 L28 22 M20 25.5 L25 25.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
]

export function PartnersStrip() {
  return (
    <section className="border-y border-[var(--color-forest-green)]/8 bg-[var(--color-soft-sand)]/25 px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-[1200px]">
        <p className="mb-7 text-center text-xs font-semibold uppercase tracking-widest text-[var(--color-text-secondary)]/60">
          Aliados, certificaciones y marcos regulatorios
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5 sm:gap-x-12">
          {PARTNERS.map((p) => (
            <div
              key={p.label}
              className="flex items-center gap-2.5 text-[var(--color-forest-green)]/50 transition-all duration-200 hover:text-[var(--color-forest-green)] hover:opacity-100"
            >
              {p.icon}
              <div className="leading-tight">
                <p className="text-sm font-bold tracking-tight">{p.label}</p>
                <p className="text-[10px] font-medium opacity-70">{p.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
