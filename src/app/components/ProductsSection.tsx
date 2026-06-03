import { ArrowRight, CheckCircle2, Leaf } from 'lucide-react'
import { ImageWithFallback } from './ImageWithFallback'
import { Reveal } from './Reveal'

type Product = {
  id: string
  name: string
  badge: string
  description: string
  priceFrom: number
  unit: string
  image: string
  fallback: string
  features: string[]
  valueTags: string[]
}

const PRODUCTS: Product[] = [
  {
    id: 'humus',
    name: 'Humus Premium Q´omer',
    badge: 'Fertilizante orgánico',
    description:
      'Humus bioactivo de alta pureza para mejorar estructura del suelo, retención hídrica y vigor radicular. Disponible en bolsas de 5 kg hasta sacos de 100 kg.',
    priceFrom: 18,
    unit: 'bolsa 5 kg',
    image:
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80',
    fallback:
      'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Alta concentración de nutrientes',
      'pH balanceado para cultivos sensibles',
      'Producción local con trazabilidad',
    ],
    valueTags: ['Suelo vivo', 'Rendimiento estable', 'Producción peruana'],
  },
  {
    id: 'lombrices',
    name: 'Lombrices rojas californianas',
    badge: 'Lombriz viva',
    description:
      'Lote vivo Eisenia foetida para compostaje acelerado, vermicultura y producción continua de humus. Desde 500 g hasta 10 millares, entregados en sustrato húmedo.',
    priceFrom: 28,
    unit: '500 gramos',
    image:
      'https://images.unsplash.com/photo-1595941069915-4ebc5197c14a?auto=format&fit=crop&w=1200&q=80',
    fallback:
      'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Alta tasa de reproducción',
      'Adaptación al clima de la sierra y costa',
      'Selección técnica por rendimiento',
    ],
    valueTags: ['Compostaje rápido', 'Ecosistema activo', 'Base para humus'],
  },
]

export function ProductsSection({ onGoToStore }: { onGoToStore: () => void }) {
  return (
    <section
      id="productos"
      className="section-padding soil-pattern bg-[var(--color-soft-sand)] px-5 sm:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="section-head mx-auto max-w-3xl text-center" as="section">
          <p className="eyebrow">Nuestros productos</p>
          <h2 className="section-title">Dos productos, una misión</h2>
          <p className="section-subtitle">
            Humus bioactivo y lombrices vivas para transformar tu suelo y hacer
            crecer tu cultivo desde adentro.
          </p>
        </Reveal>

        <div className="grid gap-7 md:grid-cols-2">
          {PRODUCTS.map((product, index) => (
            <Reveal key={product.id} delay={index * 120} className="h-full">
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

                  <p className="body-copy mt-3 line-clamp-3">{product.description}</p>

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

                  <div className="mt-auto flex items-end justify-between gap-4 pt-7">
                    <div>
                      <p className="text-lg font-bold text-[var(--color-warm-earth)]">
                        Desde S/ {product.priceFrom.toFixed(2)}
                      </p>
                      <p className="text-xs text-[var(--color-text-secondary)]">
                        por {product.unit}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onGoToStore}
                      className="btn-primary inline-flex items-center gap-2"
                    >
                      Comprar <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* CTA strip */}
        <Reveal className="mt-10 overflow-hidden rounded-2xl bg-[var(--color-forest-green)] px-6 py-7 text-center text-white sm:flex sm:items-center sm:gap-6 sm:text-left">
          <div className="sm:flex-1">
            <p className="font-heading inline-flex items-center gap-2 text-xl font-bold">
              <Leaf size={18} />
              Pack Iniciador de Vermicultura
            </p>
            <p className="mt-1 text-sm text-white/75">
              Combina Humus 5 kg + Lombrices 500 g para empezar tu compostero en
              casa. Disponible en la tienda.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToStore}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[var(--color-soft-sand)] px-5 py-3 text-sm font-bold text-[var(--color-forest-green)] transition-colors hover:bg-white sm:mt-0 sm:shrink-0"
          >
            Ver en tienda <ArrowRight size={14} />
          </button>
        </Reveal>
      </div>
    </section>
  )
}
