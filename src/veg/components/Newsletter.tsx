import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!email) return
    setSent(true)
    setEmail('')
    window.setTimeout(() => setSent(false), 3500)
  }

  return (
    <section className="vv-section bg-vv-cream">
      <div className="mx-auto max-w-5xl px-6">
        <div className="vv-grain overflow-hidden rounded-[2rem] bg-vv-forest px-8 py-14 text-center text-vv-cream md:px-16">
          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="vv-label text-vv-maize">La carta del valle</span>
            <h2 className="vv-h2 mt-3 text-vv-cream">
              Recibe la cosecha de la semana
            </h2>
            <p className="vv-lead mt-4 text-vv-cream/80">
              Cada lunes te contamos qué se cosechó, recetas andinas y ofertas para
              suscriptores. Sin spam, solo tierra fresca.
            </p>

            <form
              onSubmit={onSubmit}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="tu@correo.pe"
                className="flex-1 rounded-full border border-vv-cream/25 bg-white/10 px-5 py-3.5 text-sm text-vv-cream placeholder:text-vv-cream/50 outline-none transition focus:border-vv-maize"
              />
              <button type="submit" className="vv-btn vv-btn-clay">
                {sent ? (
                  <>
                    Suscrito
                    <Check size={16} />
                  </>
                ) : (
                  <>
                    Suscribirme
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
