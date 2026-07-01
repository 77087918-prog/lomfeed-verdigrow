import { ArrowRight, CheckCircle2, Leaf } from 'lucide-react'
import humusImage from '../../assets/humus-de-lombriz.jpg'
import lombricesImage from '../../assets/lombrices-secas.jpg'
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
    name: 'Humus de Lombriz',
    badge: 'Abono orgánico natural',
    description:
      'Abono orgánico 100% natural que mejora la estructura del suelo y aporta nutrientes esenciales para tus cultivos. Presentación en bolsa de 1 kg.',
    priceFrom: 18,
    unit: 'bolsa 1 kg',
    image: humusImage,
    fallback: humusImage,
    features: [
      'Mejora la estructura del suelo',
      'Aporta nutrientes esenciales',
      '100% natural y ecológico',
    ],
    valueTags: ['Ecológico', 'Sostenible', 'Mejora la nutrición'],
  },
  {
    id: 'lombrices',
    name: 'Lombrices Secas',
    badge: 'Alto en proteína',
    description:
      'Fuente natural de proteína como alimento complementario para aves, peces y reptiles. 100% natural, sin aditivos ni químicos. Producto peruano.',
    priceFrom: 28,
    unit: 'envase',
    image: lombricesImage,
    fallback: lombricesImage,
    features: [
      '100% natural, sin aditivos ni químicos',
      'Alto contenido de proteína',
      'Alimento para aves, peces y reptiles',
    ],
    valueTags: ['Alto en proteína', 'Sin químicos', 'Producto peruano'],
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
            Humus de lombriz para nutrir tu suelo y lombrices secas como fuente
            natural de proteína para tus animales.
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
              Compra directa y pedidos por volumen
            </p>
            <p className="mt-1 text-sm text-white/75">
              Lleva Humus de Lombriz y Lombrices Secas al por menor o solicita
              pedidos mayores. Disponible en la tienda.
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
