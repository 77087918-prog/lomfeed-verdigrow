import { Building2, FlaskConical, Package, Sprout, Tractor, Truck, Wheat } from 'lucide-react'

const SECTORS = [
  { icon: Tractor, label: 'Agroexportacion' },
  { icon: Sprout, label: 'Agricultura Organica' },
  { icon: Building2, label: 'Produccion Animal' },
  { icon: Truck, label: 'Distribucion de Insumos' },
  { icon: Building2, label: 'Gestion Municipal' },
  { icon: FlaskConical, label: 'I+D Academico' },
  { icon: Package, label: 'Industria Alimentaria' },
  { icon: Wheat, label: 'Agro Intensivo' },
]

function SectorChip({ icon: Icon, label }: { icon: typeof Tractor; label: string }) {
  return (
    <div className="flex shrink-0 items-center gap-2 rounded-full border border-[var(--color-forest-green)]/12 bg-white px-4 py-2 shadow-sm">
      <Icon size={13} className="shrink-0 text-[var(--color-forest-green)] opacity-70" />
      <span className="whitespace-nowrap text-[0.78rem] font-semibold text-[var(--color-text-secondary)]">
        {label}
      </span>
    </div>
  )
}

export function TrustBar() {
  return (
    <div className="border-y border-[var(--color-forest-green)]/8 bg-[var(--color-soft-sand)]/40 py-5">
      <p className="mb-4 text-center text-[0.68rem] font-bold uppercase tracking-[0.18em] text-[var(--color-text-secondary)]/60">
        Sectores que atendemos
      </p>

      {/* Marquee track — fade edges */}
      <div
        className="marquee-viewport relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        aria-hidden="true"
      >
        <div className="marquee-track flex gap-4 px-4">
          {/* Two identical sets for seamless loop */}
          {[...SECTORS, ...SECTORS].map((sector, i) => (
            <SectorChip key={i} icon={sector.icon} label={sector.label} />
          ))}
        </div>
      </div>
    </div>
  )
}
