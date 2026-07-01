import { Reveal } from './Reveal'

export function Story() {
  return (
    <section id="valle" className="vv-section vv-grain bg-vv-forest-deep text-vv-cream">
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
        <Reveal>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80"
              alt="Terrazas de Moray en el Valle Sagrado"
              loading="lazy"
              className="mt-8 h-64 w-full rounded-3xl object-cover shadow-2xl"
            />
            <img
              src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80"
              alt="Campesina trabajando la tierra andina"
              loading="lazy"
              className="h-72 w-full rounded-3xl object-cover shadow-2xl"
            />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <span className="vv-label text-vv-maize">Nuestra tierra</span>
          <h2 className="vv-h2 mt-3 text-vv-cream">
            Donde los incas
            <span className="block italic text-vv-maize">aprendieron a sembrar</span>
          </h2>
          <p className="vv-lead mt-5 text-vv-cream/80">
            El Valle Sagrado se extiende entre Pisac y Ollantaytambo, siguiendo el río
            Willkamayu. Sus andenes, construidos hace más de 500 años, crean microclimas
            perfectos para cada cultivo. En Moray, los incas experimentaban con semillas a
            distintas alturas; nosotros seguimos esa sabiduría.
          </p>
          <p className="vv-lead mt-4 text-vv-cream/80">
            Trabajamos con familias quechuahablantes que heredaron estas parcelas de sus
            abuelos. Cada verdura que recibes carga siglos de conocimiento agrícola.
          </p>

          <div className="mt-9 grid grid-cols-3 gap-6 border-t border-vv-cream/20 pt-7">
            <Fact value="500+" label="años de andenes" />
            <Fact value="12" label="microclimas" />
            <Fact value="0" label="químicos" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Fact({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="vv-display text-3xl font-semibold text-vv-cream md:text-4xl">{value}</p>
      <p className="vv-label mt-1 text-[0.58rem] text-vv-cream/65">{label}</p>
    </div>
  )
}
