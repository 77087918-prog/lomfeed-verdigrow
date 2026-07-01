import { ArrowRight, MountainSnow, Leaf } from 'lucide-react'

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1595855759920-86582396756c?auto=format&fit=crop&w=2000&q=80"
          alt="Andenes agrícolas del Valle Sagrado de los Incas"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-vv-forest-deep/85 via-vv-forest/55 to-vv-forest-deep/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-vv-cream via-transparent to-transparent" />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-start px-6 pb-28 pt-20 md:pb-36 md:pt-28">
        <span className="vv-chip border-vv-cream/30 bg-white/10 text-vv-cream backdrop-blur">
          <Leaf size={13} className="text-vv-maize" strokeWidth={2.2} />
          Del andén a tu mesa en 24 horas
        </span>

        <h1 className="vv-display mt-7 max-w-4xl text-[clamp(2.7rem,7vw,5.6rem)] font-semibold leading-[0.98] tracking-tight text-vv-cream">
          Verduras orgánicas
          <span className="block italic text-vv-maize">del Valle Sagrado</span>
          de los Incas
        </h1>

        <p className="vv-lead mt-6 max-w-xl text-vv-cream/85">
          Cultivamos en los andenes ancestrales de Cusco, a más de 2 800 metros de altura.
          Semillas nativas, agua de manantial y el sol de la Pachamama. Nada más.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a href="#tienda" className="vv-btn vv-btn-clay">
            Ver la cosecha
            <ArrowRight size={16} />
          </a>
          <a href="#canastas" className="vv-btn vv-btn-cream">
            Armar mi canasta
          </a>
        </div>

        <div className="mt-14 grid w-full max-w-2xl grid-cols-3 gap-4 border-t border-vv-cream/20 pt-7">
          <Stat icon={<MountainSnow size={18} />} value="2 800 m" label="Altura de cultivo" />
          <Stat icon={<Leaf size={18} />} value="+40" label="Variedades nativas" />
          <Stat icon={<Leaf size={18} />} value="30" label="Familias productoras" />
        </div>
      </div>
    </section>
  )
}

function Stat({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="text-vv-cream">
      <span className="mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/12 text-vv-maize">
        {icon}
      </span>
      <p className="vv-display text-2xl font-semibold md:text-3xl">{value}</p>
      <p className="vv-label mt-1 text-[0.6rem] text-vv-cream/70">{label}</p>
    </div>
  )
}
