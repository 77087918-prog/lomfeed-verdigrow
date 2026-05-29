import { CheckCircle2, Download } from 'lucide-react'
import { ImageWithFallback } from './ImageWithFallback'
import { Reveal } from './Reveal'

type Product = {
  name: string
  badge: string
  description: string
  price: string
  image: string
  fallback: string
  features: string[]
  valueTags: string[]
}

const PRODUCTS: Product[] = [
  {
    name: 'VerdiGrow Humus Premium',
    badge: 'Fertilizante Orgánico',
    description:
      'Humus bioactivo de alta pureza para mejorar estructura de suelo, retención hídrica y respuesta agronómica.',
    price: 'Desde $XX.XX / kg',
    image:
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80',
    fallback:
      'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Alta concentracion de nutrientes',
      'pH balanceado para cultivos sensibles',
      'Certificacion organica en proceso',
    ],
    valueTags: ['Alta pureza', 'I+D validado', 'Escalable B2B'],
  },
  {
    name: 'LomFeed Protein Meal',
    badge: 'Proteína Animal',
    description:
      'Harina proteica premium para formulaciones técnicas con alta biodisponibilidad y perfil aminoacídico estable.',
    price: 'Desde $XX.XX / kg',
    image:
      'https://images.unsplash.com/photo-1590013330451-3946e83e039c?auto=format&fit=crop&w=1200&q=80',
    fallback:
      'https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=1200&q=80',
    features: [
      '65% proteina promedio',
      'Aminoácidos esenciales completos',
      'Digestibilidad superior comprobada',
    ],
    valueTags: ['Perfil tecnico', 'Control nutricional', 'Supply estable'],
  },
  {
    name: 'RedWing Live Worms',
    badge: 'Lombriz Viva',
    description:
      'Lote vivo Eisenia foetida de genetica seleccionada para compostaje acelerado y produccion continua.',
    price: 'Desde $XX.XX / millar',
    image:
      'https://images.unsplash.com/photo-1617957743096-5f7a1f8b6f8b?auto=format&fit=crop&w=1200&q=80',
    fallback:
      'https://images.unsplash.com/photo-1595941069915-4ebc5197c14a?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Eisenia foetida certificada',
      'Alta tasa de reproduccion',
      'Adaptabilidad climatica demostrada',
    ],
    valueTags: ['Genetica seleccionada', 'Alto rendimiento', 'Produccion continua'],
  },
]

export function ProductsSection() {
  return (
    <section id="productos" className="section-padding bg-[var(--color-soft-sand)] px-5 sm:px-8">
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="section-head mx-auto max-w-3xl text-center" as="section">
          <p className="eyebrow">Línea Comercial</p>
          <h2 className="section-title">Catálogo de Productos Premium</h2>
          <p className="section-subtitle">
            Soluciones ecológicas desarrolladas para rendimiento productivo,
            calidad constante y escala comercial.
          </p>
        </Reveal>

        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {PRODUCTS.map((product, index) => (
            <Reveal key={product.name} delay={index * 120} className="h-full">
              <article className="product-card h-full overflow-hidden rounded-xl bg-white">
                <div className="relative aspect-video overflow-hidden">
                  <ImageWithFallback
                    src={product.image}
                    fallback={product.fallback}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                  <div className="product-image-overlay" />
                  <span className="absolute right-3 top-3 rounded-full bg-[var(--color-forest-green)] px-3 py-1 text-xs font-semibold text-white">
                    {product.badge}
                  </span>
                </div>

                <div className="flex h-[calc(100%-1px)] flex-col p-6">
                  <h3 className="font-heading text-2xl font-semibold text-[var(--color-forest-green)]">
                    {product.name}
                  </h3>

                  <p className="body-copy mt-3 line-clamp-3">
                    {product.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {product.valueTags.map((tag) => (
                      <span key={tag} className="product-value-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-5 space-y-2">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm">
                        <CheckCircle2
                          size={16}
                          className="mt-0.5 shrink-0 text-[var(--color-forest-green)]"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-7">
                    <p className="text-lg font-bold text-[var(--color-warm-earth)]">
                      {product.price}
                    </p>

                    <button type="button" className="btn-primary mt-4 w-full">
                      Solicitar Cotización
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Catalog download CTA */}
        <Reveal className="mt-12 flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-[var(--color-text-secondary)]">
            ¿Querés conocer especificaciones técnicas completas, fichas de seguridad y condiciones B2B?
          </p>
          <a
            href="/catalogo-lomfeed-verdigrow.pdf"
            download
            onClick={(e) => {
              e.preventDefault()
              const el = document.getElementById('contacto')
              if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: 'smooth' })
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-forest-green)] px-6 py-3 text-sm font-semibold text-[var(--color-forest-green)] transition-all duration-200 hover:bg-[var(--color-forest-green)] hover:text-white"
          >
            <Download size={16} />
            Descargar Catálogo Técnico PDF
          </a>
          <p className="text-xs text-[var(--color-text-secondary)]/60">
            Completá el formulario y te enviamos el catálogo completo por email.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
