import { useState } from 'react'
import { Plus } from 'lucide-react'
import { categories, products, type Product } from '../data'
import { formatSoles, useCart } from '../cartContext'
import { Reveal } from './Reveal'

export function Products() {
  const [active, setActive] = useState<(typeof categories)[number]>('Todo')
  const { add } = useCart()

  const visible =
    active === 'Todo' ? products : products.filter((product) => product.category === active)

  return (
    <section id="tienda" className="vv-section bg-vv-cream">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="vv-label text-vv-clay">La cosecha de esta semana</span>
            <h2 className="vv-h2 mt-3">Recién arrancado de la tierra</h2>
            <p className="vv-lead mt-4">
              Lo que ves es lo que se cosechó estos días. Cambia cada semana según lo que la
              chakra nos regala.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                className={[
                  'vv-label rounded-full px-4 py-2 text-[0.64rem] transition-all',
                  active === category
                    ? 'bg-vv-forest text-vv-cream'
                    : 'border border-vv-forest/20 text-vv-ink-soft hover:border-vv-forest/50',
                ].join(' ')}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((product, index) => (
            <Reveal key={product.id} delay={(index % 4) * 80} as="article">
              <ProductCard product={product} onAdd={() => add(product)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProductCard({ product, onAdd }: { product: Product; onAdd: () => void }) {
  return (
    <div className="vv-card flex h-full flex-col">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="vv-card-img h-full w-full object-cover"
        />
        {product.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-vv-cream/95 px-3 py-1 vv-label text-[0.58rem] text-vv-clay-deep">
            {product.tag}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <span className="vv-label text-[0.58rem] text-vv-moss">{product.category}</span>
        <h3 className="vv-display mt-1.5 text-xl font-semibold leading-tight text-vv-forest-deep">
          {product.name}
        </h3>
        {product.quechua && (
          <span className="mt-0.5 text-sm italic text-vv-ink-soft/80">{product.quechua}</span>
        )}
        <p className="mt-2 flex-1 text-[0.82rem] leading-relaxed text-vv-ink-soft">
          {product.note}
        </p>

        <div className="mt-5 flex items-center justify-between">
          <div>
            <p className="vv-display text-lg font-semibold text-vv-forest">
              {formatSoles(product.price)}
            </p>
            <p className="text-xs text-vv-ink-soft">por {product.unit}</p>
          </div>
          <button
            type="button"
            onClick={onAdd}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-vv-forest text-vv-cream transition-all hover:scale-110 hover:bg-vv-clay"
            aria-label={`Agregar ${product.name} a la canasta`}
          >
            <Plus size={20} strokeWidth={2.4} />
          </button>
        </div>
      </div>
    </div>
  )
}
