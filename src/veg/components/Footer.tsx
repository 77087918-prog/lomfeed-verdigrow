import { MapPin, Phone, Mail, Camera, MessageCircle } from 'lucide-react'
import { Brand } from './Brand'

const columns = [
  {
    title: 'Tienda',
    links: ['Verduras de hoja', 'Tubérculos andinos', 'Granos ancestrales', 'Hierbas aromáticas'],
  },
  {
    title: 'Canastas',
    links: ['Canasta Ch´aska', 'Canasta Inti', 'Canasta Pacha', 'Regala una canasta'],
  },
  {
    title: 'Nosotros',
    links: ['El Valle Sagrado', 'Nuestras familias', 'Compromiso orgánico', 'Preguntas frecuentes'],
  },
]

export function Footer() {
  return (
    <footer className="bg-vv-forest-deep text-vv-cream">
      <div className="vv-terrace" />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Brand tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-vv-cream/70">
              Verduras orgánicas cultivadas en los andenes del Valle Sagrado de los Incas.
              Del campesino a tu mesa, con respeto por la Pachamama.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="#top"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-vv-cream/25 text-vv-cream/80 transition-all hover:-translate-y-0.5 hover:border-vv-maize hover:text-vv-maize"
              >
                <Camera size={18} />
              </a>
              <a
                href="#top"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-vv-cream/25 text-vv-cream/80 transition-all hover:-translate-y-0.5 hover:border-vv-maize hover:text-vv-maize"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h4 className="vv-label text-[0.62rem] text-vv-maize">{column.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#top"
                      className="text-sm text-vv-cream/75 transition-colors hover:text-vv-cream"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-4 border-t border-vv-cream/15 pt-8 text-sm text-vv-cream/70 sm:grid-cols-3">
          <span className="flex items-center gap-2">
            <MapPin size={15} className="text-vv-maize" />
            Urubamba, Valle Sagrado, Cusco
          </span>
          <span className="flex items-center gap-2">
            <Phone size={15} className="text-vv-maize" />
            +51 984 000 000
          </span>
          <span className="flex items-center gap-2">
            <Mail size={15} className="text-vv-maize" />
            hola@sumaqchakra.pe
          </span>
        </div>

        <p className="mt-8 text-xs text-vv-cream/50">
          © {new Date().getFullYear()} Sumaq Chakra — Verduras orgánicas del Valle Sagrado.
          Hecho con respeto por la tierra.
        </p>
      </div>
    </footer>
  )
}
