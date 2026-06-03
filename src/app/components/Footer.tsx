import { Clock3, Globe, Handshake, Leaf, Mail, MapPin, Phone } from 'lucide-react'

const productLinks = [
  'Humus Premium Q´omer',
  'Lombrices rojas californianas',
  'Tienda en línea',
  'Consulta completa',
]

const companyLinks = ['Nosotros', 'Proceso', 'Impacto', 'Respaldo académico']

export function Footer() {
  return (
    <footer className="bg-[var(--color-forest-green)] px-5 pb-8 pt-14 text-white sm:px-8">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <h3 className="font-heading text-xl font-bold">Q´omer Allpa</h3>
            <p className="mt-3 text-sm text-white/85">
              Tierra verde, vida nueva para tu suelo.
            </p>

            <div className="mt-5 flex items-center gap-3 text-[var(--color-soft-sand)]">
              <a href="#" aria-label="Portal Corporativo" className="footer-icon-link">
                <Globe size={20} />
              </a>
              <a href="#" aria-label="Alianzas" className="footer-icon-link">
                <Handshake size={20} />
              </a>
              <a href="#" aria-label="Sostenibilidad" className="footer-icon-link">
                <Leaf size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Productos</h4>
            <ul className="footer-list">
              {productLinks.map((item) => (
                <li key={item}>
                  <a href="#productos" className="footer-link">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Empresa</h4>
            <ul className="footer-list">
              {companyLinks.map((item) => (
                <li key={item}>
                  <a href="#" className="footer-link">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Contacto</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/90">
              <li className="flex items-center gap-2">
                <Mail size={16} /> contacto@qomeriallpa.pe
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} /> +51 XXX XXX XXX
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} /> Mercado Vinocanchon Cusco
              </li>
            </ul>

            <div className="footer-ops-card mt-5">
              <p className="footer-ops-title">Operación Comercial</p>
              <p>Lunes a Viernes: 08:00 - 18:00</p>
              <p>Sábado: 09:00 - 13:00</p>
              <p className="footer-ops-sla">
                <Clock3 size={14} /> Respuesta promedio: menor a 24 horas hábiles
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/25 pt-6 text-sm text-white/80 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Q´omer Allpa. Todos los derechos reservados.</p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Universidad Continental</span>
            <a href="#" className="footer-legal-link">Términos y Condiciones</a>
            <a href="#" className="footer-legal-link">Política de Privacidad</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
