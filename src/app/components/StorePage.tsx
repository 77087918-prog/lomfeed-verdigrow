import {
  ArrowLeft,
  AlertTriangle,
  Building2,
  CheckCircle2,
  CreditCard,
  QrCode,
  Leaf,
  Minus,
  Package,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Trash2,
} from 'lucide-react'
import { type FormEvent, useMemo, useState } from 'react'
import { showToast } from '../hooks/useToast'
import { ImageWithFallback } from './ImageWithFallback'

/* ─── Types ──────────────────────────────────────────────────────────────── */

type Variant = { id: string; label: string; price: number }

type StoreProduct = {
  id: string
  name: string
  badge: string
  description: string
  image: string
  fallback: string
  icon: 'leaf' | 'package'
  variants: Variant[]
  features: string[]
}

type CartItem = {
  productId: string
  productName: string
  variantId: string
  variantLabel: string
  price: number
  qty: number
}

type Step = 'shop' | 'cart' | 'shipping' | 'payment' | 'confirmed'

type Shipping = {
  nombre: string
  correo: string
  telefono: string
  direccion: string
  ciudad: string
  notas: string
}

/* ─── Data ───────────────────────────────────────────────────────────────── */

const PRODUCTS: StoreProduct[] = [
  {
    id: 'humus',
    name: 'Humus Premium Q´omer',
    badge: 'Fertilizante orgánico',
    description:
      'Humus bioactivo de alta pureza. Ideal para horticultura, viveros, jardines y cultivos intensivos. Mejora estructura del suelo y retención hídrica.',
    image:
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80',
    fallback:
      'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=80',
    icon: 'leaf',
    variants: [
      { id: 'h5', label: 'Bolsa 5 kg', price: 18 },
      { id: 'h25', label: 'Bolsa 25 kg', price: 75 },
      { id: 'h50', label: 'Saco 50 kg', price: 135 },
      { id: 'h100', label: 'Saco 100 kg', price: 240 },
    ],
    features: [
      'Materia orgánica > 40%',
      'pH balanceado 6.5–7.2',
      'Sin patógenos ni químicos',
    ],
  },
  {
    id: 'lombrices',
    name: 'Lombrices rojas californianas',
    badge: 'Lombriz viva',
    description:
      'Eisenia foetida lista para compostaje doméstico, huertos urbanos y producción continua de vermicompost. Envío seguro en sustrato húmedo.',
    image:
      'https://images.unsplash.com/photo-1595941069915-4ebc5197c14a?auto=format&fit=crop&w=900&q=80',
    fallback:
      'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80',
    icon: 'package',
    variants: [
      { id: 'l500', label: '500 gramos (~500)', price: 28 },
      { id: 'l1k', label: '1 millar (1,000)', price: 48 },
      { id: 'l5k', label: '5 millares (5,000)', price: 210 },
      { id: 'l10k', label: '10 millares (10,000)', price: 380 },
    ],
    features: [
      'Alta tasa reproductiva',
      'Envío en sustrato húmedo',
      'Adaptadas al clima peruano',
    ],
  },
]

const PAYMENT_OPTIONS = [
  {
    id: 'yape',
    label: 'Yape',
    detail: 'Pago instantáneo por código QR',
    Icon: Smartphone,
  },
  {
    id: 'plin',
    label: 'Plin',
    detail: 'Transferencia rápida vía Plin',
    Icon: Smartphone,
  },
  {
    id: 'transferencia',
    label: 'Transferencia bancaria',
    detail: 'BCP · Interbank · BanBif',
    Icon: Building2,
  },
  {
    id: 'tarjeta',
    label: 'Tarjeta de crédito/débito',
    detail: 'Visa y Mastercard (demo)',
    Icon: CreditCard,
  },
]

const CHECKOUT_STEPS: { id: Step; label: string }[] = [
  { id: 'shop', label: 'Tienda' },
  { id: 'cart', label: 'Carrito' },
  { id: 'shipping', label: 'Envío' },
  { id: 'payment', label: 'Pago' },
  { id: 'confirmed', label: 'Listo' },
]

/* ─── Sub-components ─────────────────────────────────────────────────────── */

function TopBar({
  title,
  onBack,
  cartCount,
  onViewCart,
}: {
  title: string
  onBack: () => void
  cartCount: number
  onViewCart: () => void
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--color-forest-green)]/10 bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center gap-4 px-5 sm:px-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[var(--color-forest-green)] transition-colors hover:text-[var(--color-warm-earth)]"
        >
          <ArrowLeft size={15} />
          Atrás
        </button>
        <span className="flex-1 text-center text-sm font-bold text-[var(--color-forest-green)]">
          {title}
        </span>
        <button
          type="button"
          onClick={onViewCart}
          className="relative shrink-0 text-[var(--color-forest-green)]"
        >
          <ShoppingCart size={20} />
          {cartCount > 0 && (
            <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--color-warm-earth)] text-[10px] font-bold text-white">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}

function StepBar({ currentStep }: { currentStep: Step }) {
  const currentIdx = CHECKOUT_STEPS.findIndex((s) => s.id === currentStep)
  return (
    <div className="mb-8 flex items-center overflow-x-auto pb-1">
      {CHECKOUT_STEPS.map((s, i) => (
        <div key={s.id} className="flex items-center">
          <div
            className={[
              'flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors',
              i < currentIdx
                ? 'bg-[var(--color-forest-green)] text-white'
                : i === currentIdx
                  ? 'bg-[var(--color-warm-earth)] text-white'
                  : 'bg-[var(--color-forest-green)]/10 text-[var(--color-forest-green)]/35',
            ].join(' ')}
          >
            {i < currentIdx ? <CheckCircle2 size={13} /> : i + 1}
          </div>
          <span
            className={[
              'ml-1.5 mr-3 hidden text-xs font-semibold sm:inline',
              i === currentIdx
                ? 'text-[var(--color-warm-earth)]'
                : 'text-[var(--color-forest-green)]/40',
            ].join(' ')}
          >
            {s.label}
          </span>
          {i < CHECKOUT_STEPS.length - 1 && (
            <div
              className={[
                'mr-1.5 h-px w-5 flex-shrink-0',
                i < currentIdx
                  ? 'bg-[var(--color-forest-green)]'
                  : 'bg-[var(--color-forest-green)]/15',
              ].join(' ')}
            />
          )}
        </div>
      ))}
    </div>
  )
}

/* ─── Main Component ─────────────────────────────────────────────────────── */

export function StorePage({ onBack }: { onBack: () => void }) {
  const [step, setStep] = useState<Step>('shop')
  const [cart, setCart] = useState<CartItem[]>([])
  const [selected, setSelected] = useState<Record<string, string>>(
    () => Object.fromEntries(PRODUCTS.map((p) => [p.id, p.variants[0].id])),
  )
  const [shipping, setShipping] = useState<Shipping>({
    nombre: '',
    correo: '',
    telefono: '',
    direccion: '',
    ciudad: '',
    notas: '',
  })
  const [payMethod, setPayMethod] = useState('yape')
  const [orderNum, setOrderNum] = useState('')

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart])
  const cartTotal = useMemo(
    () => cart.reduce((s, i) => s + i.price * i.qty, 0),
    [cart],
  )

  const itemKey = (c: CartItem) => `${c.productId}:${c.variantId}`

  const addToCart = (product: StoreProduct) => {
    const variantId = selected[product.id]
    const variant = product.variants.find((v) => v.id === variantId)!
    const key = `${product.id}:${variantId}`
    setCart((prev) => {
      const existing = prev.find((i) => itemKey(i) === key)
      if (existing) {
        return prev.map((i) =>
          itemKey(i) === key ? { ...i, qty: i.qty + 1 } : i,
        )
      }
      return [
        ...prev,
        {
          productId: product.id,
          productName: product.name,
          variantId,
          variantLabel: variant.label,
          price: variant.price,
          qty: 1,
        },
      ]
    })
    showToast(`${variant.label} agregado`, product.icon)
  }

  const changeQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (itemKey(i) === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0),
    )
  }

  const removeItem = (key: string) =>
    setCart((prev) => prev.filter((i) => itemKey(i) !== key))

  const addPackIniciador = () => {
    setCart((prev) => {
      let next = prev
      const addOrIncrement = (
        list: CartItem[],
        entry: CartItem,
      ): CartItem[] => {
        const key = itemKey(entry)
        const exists = list.find((i) => itemKey(i) === key)
        if (exists) return list.map((i) => (itemKey(i) === key ? { ...i, qty: i.qty + 1 } : i))
        return [...list, entry]
      }
      next = addOrIncrement(next, {
        productId: 'humus',
        productName: PRODUCTS[0].name,
        variantId: 'h5',
        variantLabel: 'Bolsa 5 kg',
        price: 18,
        qty: 1,
      })
      next = addOrIncrement(next, {
        productId: 'lombrices',
        productName: PRODUCTS[1].name,
        variantId: 'l500',
        variantLabel: '500 gramos (~500)',
        price: 28,
        qty: 1,
      })
      return next
    })
    showToast('Pack Iniciador agregado al carrito', 'leaf')
  }

  const confirmOrder = () => {
    setOrderNum(`QA-${Date.now().toString().slice(-6)}`)
    setStep('confirmed')
    setCart([])
  }

  const resetStore = () => {
    setStep('shop')
    setShipping({ nombre: '', correo: '', telefono: '', direccion: '', ciudad: '', notas: '' })
    setPayMethod('yape')
    setOrderNum('')
  }

  /* ──────────────────────────── SHOP ──────────────────────────────────── */

  if (step === 'shop') {
    return (
      <div className="min-h-screen bg-[var(--color-soft-sand)]/30">
        {/* Store navbar */}
        <header className="sticky top-0 z-30 border-b border-[var(--color-forest-green)]/10 bg-white/92 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-forest-green)] transition-colors hover:text-[var(--color-warm-earth)]"
            >
              <ArrowLeft size={16} />
              Volver al inicio
            </button>
            <div className="hidden items-center gap-2 font-heading text-base font-bold text-[var(--color-forest-green)] sm:flex">
              <Leaf size={16} />
              Q´omer Allpa · Tienda
            </div>
            <button
              type="button"
              onClick={() => setStep('cart')}
              className="relative inline-flex items-center gap-2 rounded-xl bg-[var(--color-forest-green)] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[var(--color-forest-green)]/85"
            >
              <ShoppingCart size={16} />
              Carrito
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-warm-earth)] text-xs font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8">
          {/* Heading */}
          <div className="mb-8 max-w-xl">
            <p className="eyebrow">Tienda en línea</p>
            <h1 className="font-heading text-3xl font-bold text-[var(--color-forest-green)] md:text-4xl">
              Elige tu producto
            </h1>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              Selecciona la presentación, agrégala al carrito y completa tu pedido. Te
              contactamos para coordinar el envío.
            </p>
          </div>

          {/* Product grid */}
          <div className="grid gap-8 md:grid-cols-2">
            {PRODUCTS.map((product) => {
              const activeVariantId = selected[product.id]
              const activeVariant =
                product.variants.find((v) => v.id === activeVariantId) ??
                product.variants[0]
              const inCartQty = cart
                .filter((i) => i.productId === product.id)
                .reduce((s, i) => s + i.qty, 0)

              return (
                <article
                  key={product.id}
                  className="product-card overflow-hidden rounded-2xl bg-white"
                >
                  {/* Image */}
                  <div className="relative h-52 overflow-hidden">
                    <ImageWithFallback
                      src={product.image}
                      fallback={product.fallback}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="product-image-overlay" />
                    <span className="absolute right-3 top-3 rounded-full bg-[var(--color-forest-green)] px-3 py-1 text-xs font-semibold text-white">
                      {product.badge}
                    </span>
                    {inCartQty > 0 && (
                      <span className="absolute left-3 top-3 rounded-full bg-[var(--color-warm-earth)] px-2.5 py-1 text-xs font-bold text-white">
                        {inCartQty} en carrito
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col p-6">
                    <h2 className="font-heading text-xl font-bold text-[var(--color-forest-green)]">
                      <span className="inline-flex items-center gap-2">
                        {product.icon === 'leaf' ? <Leaf size={18} /> : <Package size={18} />}
                        {product.name}
                      </span>
                    </h2>
                    <p className="body-copy mt-2 text-sm leading-relaxed">
                      {product.description}
                    </p>

                    {/* Features */}
                    <ul className="mt-4 space-y-1.5">
                      {product.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)]"
                        >
                          <CheckCircle2
                            size={13}
                            className="shrink-0 text-[var(--color-forest-green)]"
                          />
                          {f}
                        </li>
                      ))}
                    </ul>

                    {/* Variant selector */}
                    <div className="mt-5">
                      <p className="mb-2.5 text-[10px] font-extrabold uppercase tracking-widest text-[var(--color-warm-earth)]">
                        Presentación
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {product.variants.map((v) => (
                          <button
                            key={v.id}
                            type="button"
                            onClick={() =>
                              setSelected((prev) => ({
                                ...prev,
                                [product.id]: v.id,
                              }))
                            }
                            className={[
                              'rounded-xl border px-3 py-2.5 text-left transition-all duration-150',
                              activeVariantId === v.id
                                ? 'border-[var(--color-forest-green)] bg-[var(--color-forest-green)]/7 font-semibold text-[var(--color-forest-green)] shadow-sm'
                                : 'border-black/10 text-[var(--color-text-secondary)] hover:border-[var(--color-forest-green)]/40',
                            ].join(' ')}
                          >
                            <span className="block text-xs">{v.label}</span>
                            <span className="mt-0.5 block text-sm font-bold">
                              S/ {v.price.toFixed(2)}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Price + Add */}
                    <div className="mt-5 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xl font-bold text-[var(--color-warm-earth)]">
                          S/ {activeVariant.price.toFixed(2)}
                        </p>
                        <p className="text-xs text-[var(--color-text-secondary)]">
                          {activeVariant.label}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => addToCart(product)}
                        className="btn-primary inline-flex items-center gap-2 py-2.5 text-sm"
                      >
                        <Plus size={15} />
                        Agregar
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          {/* Pack iniciador banner */}
          <div className="mt-10 overflow-hidden rounded-2xl bg-[var(--color-forest-green)] px-6 py-7 text-white sm:flex sm:items-center sm:gap-6">
            <div className="sm:flex-1">
              <p className="font-heading inline-flex items-center gap-2 text-xl font-bold">
                <Leaf size={18} />
                Pack Iniciador de Vermicultura
              </p>
              <p className="mt-1 text-sm text-white/75">
                Humus 5 kg + Lombrices 500 g — todo lo que necesitas para tu
                primer compostero en casa.
              </p>
            </div>
            <button
              type="button"
              onClick={addPackIniciador}
              className="mt-4 inline-block rounded-xl bg-[var(--color-soft-sand)] px-5 py-3 text-sm font-bold text-[var(--color-forest-green)] transition-colors hover:bg-white sm:mt-0 sm:shrink-0"
            >
              Agregar pack — S/ 46.00
            </button>
          </div>
        </main>

        {/* Sticky cart bar */}
        {cartCount > 0 && (
          <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-forest-green)]/15 bg-white/95 px-5 py-3 backdrop-blur-md sm:px-8">
            <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4">
              <p className="text-sm font-semibold text-[var(--color-forest-green)]">
                {cartCount} ítem{cartCount !== 1 ? 's' : ''} ·{' '}
                <span className="text-[var(--color-warm-earth)]">
                  S/ {cartTotal.toFixed(2)}
                </span>
              </p>
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="btn-primary inline-flex items-center gap-2 py-2.5 text-sm"
              >
                Ver carrito
                <ShoppingBag size={15} />
              </button>
            </div>
          </div>
        )}
      </div>
    )
  }

  /* ──────────────────────────── CART ──────────────────────────────────── */

  if (step === 'cart') {
    return (
      <div className="min-h-screen bg-[var(--color-soft-sand)]/30 pb-28">
        <TopBar
          title="Tu carrito"
          onBack={() => setStep('shop')}
          cartCount={cartCount}
          onViewCart={() => {}}
        />
        <main className="mx-auto max-w-[720px] px-5 py-8 sm:px-8">
          <StepBar currentStep="cart" />

          <h2 className="font-heading text-2xl font-bold text-[var(--color-forest-green)]">
            Revisa tu pedido
          </h2>

          {cart.length === 0 ? (
            <div className="mt-12 text-center">
              <p className="text-[var(--color-text-secondary)]">
                Tu carrito está vacío.
              </p>
              <button
                type="button"
                onClick={() => setStep('shop')}
                className="btn-primary mt-4 inline-flex items-center gap-2"
              >
                <ArrowLeft size={16} />
                Volver a la tienda
              </button>
            </div>
          ) : (
            <>
              <div className="mt-5 space-y-3">
                {cart.map((item) => {
                  const key = itemKey(item)
                  return (
                    <div
                      key={key}
                      className="flex items-center gap-3 rounded-xl border border-[var(--color-forest-green)]/10 bg-white p-4"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[var(--color-forest-green)]">
                          {item.productName}
                        </p>
                        <p className="text-xs text-[var(--color-text-secondary)]">
                          {item.variantLabel} · S/ {item.price.toFixed(2)} c/u
                        </p>
                      </div>
                      {/* Qty controls */}
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => changeQty(key, -1)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--color-forest-green)]/20 text-[var(--color-forest-green)] transition-colors hover:bg-[var(--color-soft-sand)]"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="min-w-6 text-center text-sm font-bold">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => changeQty(key, 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--color-forest-green)]/20 text-[var(--color-forest-green)] transition-colors hover:bg-[var(--color-soft-sand)]"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <p className="min-w-[4.5rem] text-right text-sm font-bold text-[var(--color-warm-earth)]">
                        S/ {(item.price * item.qty).toFixed(2)}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeItem(key)}
                        className="text-red-400 transition-colors hover:text-red-600"
                        aria-label="Eliminar producto"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  )
                })}
              </div>

              {/* Totals */}
              <div className="mt-5 rounded-xl border border-[var(--color-forest-green)]/10 bg-white p-4">
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-text-secondary)]">Subtotal</span>
                  <span className="font-semibold">S/ {cartTotal.toFixed(2)}</span>
                </div>
                <div className="mt-2 flex justify-between text-sm">
                  <span className="text-[var(--color-text-secondary)]">Envío</span>
                  <span className="font-semibold text-green-700">A coordinar</span>
                </div>
                <div className="mt-3 flex justify-between border-t border-[var(--color-forest-green)]/10 pt-3 text-base font-bold">
                  <span>Total estimado</span>
                  <span className="text-[var(--color-warm-earth)]">
                    S/ {cartTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep('shipping')}
                className="btn-primary mt-5 w-full py-3 text-center text-base"
              >
                Continuar con envío →
              </button>
            </>
          )}
        </main>
      </div>
    )
  }

  /* ──────────────────────────── SHIPPING ──────────────────────────────── */

  if (step === 'shipping') {
    const handleShipping = (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      setStep('payment')
    }

    return (
      <div className="min-h-screen bg-[var(--color-soft-sand)]/30 pb-28">
        <TopBar
          title="Datos de envío"
          onBack={() => setStep('cart')}
          cartCount={cartCount}
          onViewCart={() => setStep('cart')}
        />
        <main className="mx-auto max-w-[720px] px-5 py-8 sm:px-8">
          <StepBar currentStep="shipping" />

          <h2 className="font-heading text-2xl font-bold text-[var(--color-forest-green)]">
            ¿A dónde enviamos?
          </h2>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            Ingresa tus datos para coordinar la entrega por WhatsApp.
          </p>

          <form onSubmit={handleShipping} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              {/* Nombre */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[var(--color-forest-green)]">
                  Nombre completo <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  value={shipping.nombre}
                  onChange={(e) =>
                    setShipping((p) => ({ ...p, nombre: e.target.value }))
                  }
                  className="rounded-[10px] border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-[var(--color-forest-green)] focus:ring-2 focus:ring-[var(--color-forest-green)]/10"
                />
              </div>
              {/* Correo */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[var(--color-forest-green)]">
                  Correo electrónico <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={shipping.correo}
                  onChange={(e) =>
                    setShipping((p) => ({ ...p, correo: e.target.value }))
                  }
                  className="rounded-[10px] border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-[var(--color-forest-green)] focus:ring-2 focus:ring-[var(--color-forest-green)]/10"
                />
              </div>
              {/* Teléfono */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[var(--color-forest-green)]">
                  Teléfono / WhatsApp <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="Ej: 987 654 321"
                  value={shipping.telefono}
                  onChange={(e) =>
                    setShipping((p) => ({ ...p, telefono: e.target.value }))
                  }
                  className="rounded-[10px] border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-[var(--color-forest-green)] focus:ring-2 focus:ring-[var(--color-forest-green)]/10"
                />
              </div>
              {/* Ciudad */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[var(--color-forest-green)]">
                  Ciudad / Distrito <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Lima, Huancayo, Arequipa"
                  value={shipping.ciudad}
                  onChange={(e) =>
                    setShipping((p) => ({ ...p, ciudad: e.target.value }))
                  }
                  className="rounded-[10px] border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-[var(--color-forest-green)] focus:ring-2 focus:ring-[var(--color-forest-green)]/10"
                />
              </div>
            </div>

            {/* Dirección */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-[var(--color-forest-green)]">
                Dirección completa <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="Av. / Jr. / Calle, número, referencia"
                value={shipping.direccion}
                onChange={(e) =>
                  setShipping((p) => ({ ...p, direccion: e.target.value }))
                }
                className="rounded-[10px] border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-[var(--color-forest-green)] focus:ring-2 focus:ring-[var(--color-forest-green)]/10"
              />
            </div>

            {/* Notas */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-[var(--color-forest-green)]">
                Notas adicionales (opcional)
              </label>
              <textarea
                rows={3}
                placeholder="Referencia, instrucciones de entrega, horario preferido..."
                value={shipping.notas}
                onChange={(e) =>
                  setShipping((p) => ({ ...p, notas: e.target.value }))
                }
                className="resize-none rounded-[10px] border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-[var(--color-forest-green)] focus:ring-2 focus:ring-[var(--color-forest-green)]/10"
              />
            </div>

            <button
              type="submit"
              className="btn-primary mt-2 w-full py-3 text-base"
            >
              Continuar al pago →
            </button>
          </form>
        </main>
      </div>
    )
  }

  /* ──────────────────────────── PAYMENT ──────────────────────────────── */

  if (step === 'payment') {
    return (
      <div className="min-h-screen bg-[var(--color-soft-sand)]/30 pb-28">
        <TopBar
          title="Método de pago"
          onBack={() => setStep('shipping')}
          cartCount={cartCount}
          onViewCart={() => setStep('cart')}
        />
        <main className="mx-auto max-w-[720px] px-5 py-8 sm:px-8">
          <StepBar currentStep="payment" />

          <h2 className="font-heading text-2xl font-bold text-[var(--color-forest-green)]">
            ¿Cómo quieres pagar?
          </h2>

          {/* Order summary */}
          <div className="mt-4 rounded-xl border border-[var(--color-forest-green)]/10 bg-white p-5">
            <p className="mb-3 text-[10px] font-extrabold uppercase tracking-widest text-[var(--color-warm-earth)]">
              Resumen del pedido
            </p>
            <div className="space-y-2">
              {cart.map((item) => (
                <div
                  key={itemKey(item)}
                  className="flex justify-between text-sm"
                >
                  <span className="text-[var(--color-text-secondary)]">
                    {item.productName} · {item.variantLabel} ×{item.qty}
                  </span>
                  <span className="font-semibold">
                    S/ {(item.price * item.qty).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[var(--color-forest-green)]/10 pt-3 text-base font-bold">
              <span>Total</span>
              <span className="text-[var(--color-warm-earth)]">
                S/ {cartTotal.toFixed(2)}
              </span>
            </div>
            <p className="mt-2 text-xs text-[var(--color-text-secondary)]">
              Envío a {shipping.ciudad} · {shipping.direccion}
            </p>
          </div>

          {/* Payment methods */}
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {PAYMENT_OPTIONS.map(({ id, label, detail, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setPayMethod(id)}
                className={[
                  'flex items-center gap-3 rounded-xl border p-4 text-left transition-all duration-150',
                  payMethod === id
                    ? 'border-[var(--color-forest-green)] bg-[var(--color-forest-green)]/6 shadow-sm ring-1 ring-[var(--color-forest-green)]/20'
                    : 'border-black/10 bg-white hover:border-[var(--color-forest-green)]/35',
                ].join(' ')}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-soft-sand)]">
                  <Icon size={18} className="text-[var(--color-forest-green)]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[var(--color-forest-green)]">
                    {label}
                  </p>
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    {detail}
                  </p>
                </div>
                {payMethod === id && (
                  <CheckCircle2
                    size={16}
                    className="ml-auto shrink-0 text-[var(--color-forest-green)]"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Card demo form */}
          {payMethod === 'tarjeta' && (
            <div className="mt-4 rounded-xl border border-[var(--color-forest-green)]/15 bg-white p-5">
              <p className="mb-4 text-[10px] font-extrabold uppercase tracking-widest text-[var(--color-warm-earth)]">
                Datos de tarjeta
              </p>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Número de tarjeta"
                  maxLength={19}
                  className="w-full rounded-lg border border-black/10 px-4 py-3 text-sm outline-none transition focus:border-[var(--color-forest-green)]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="MM / AA"
                    maxLength={5}
                    className="w-full rounded-lg border border-black/10 px-4 py-3 text-sm outline-none transition focus:border-[var(--color-forest-green)]"
                  />
                  <input
                    type="text"
                    placeholder="CVV"
                    maxLength={4}
                    className="w-full rounded-lg border border-black/10 px-4 py-3 text-sm outline-none transition focus:border-[var(--color-forest-green)]"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Nombre en la tarjeta"
                  className="w-full rounded-lg border border-black/10 px-4 py-3 text-sm outline-none transition focus:border-[var(--color-forest-green)]"
                />
              </div>
              <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2.5 text-xs text-amber-700">
                <span className="inline-flex items-center gap-1.5">
                  <AlertTriangle size={14} />
                  Formulario de demostración. No se procesan pagos reales.
                </span>
              </p>
            </div>
          )}

          {/* QR placeholder for Yape/Plin */}
          {(payMethod === 'yape' || payMethod === 'plin') && (
            <div className="mt-4 flex flex-col items-center gap-3 rounded-xl border border-[var(--color-forest-green)]/15 bg-white p-6 text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-xl bg-[var(--color-soft-sand)]">
                <QrCode size={42} className="text-[var(--color-forest-green)]" />
              </div>
              <p className="text-sm font-semibold text-[var(--color-forest-green)]">
                Código QR disponible al confirmar el pedido
              </p>
              <p className="text-xs text-[var(--color-text-secondary)]">
                Te enviaremos el QR por WhatsApp para completar el pago.
              </p>
            </div>
          )}

          {payMethod === 'transferencia' && (
            <div className="mt-4 rounded-xl border border-[var(--color-forest-green)]/15 bg-white p-5">
              <p className="mb-3 text-[10px] font-extrabold uppercase tracking-widest text-[var(--color-warm-earth)]">
                Datos bancarios (demo)
              </p>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="font-semibold">Banco:</span> BCP
                </p>
                <p>
                  <span className="font-semibold">Cuenta:</span> 123-456789-0-12
                </p>
                <p>
                  <span className="font-semibold">CCI:</span>{' '}
                  002-123-001234567890-12
                </p>
                <p>
                  <span className="font-semibold">Titular:</span> Q´omer Allpa
                  SAC
                </p>
              </div>
              <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2.5 text-xs text-amber-700">
                <span className="inline-flex items-center gap-1.5">
                  <AlertTriangle size={14} />
                  Datos de demostración. Te enviaremos los datos reales por correo.
                </span>
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={confirmOrder}
            className="btn-primary mt-6 w-full py-3 text-base"
          >
            Confirmar pedido — S/ {cartTotal.toFixed(2)}
          </button>
        </main>
      </div>
    )
  }

  /* ──────────────────────────── CONFIRMED ─────────────────────────────── */

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-soft-sand)]/40 px-5 py-16 text-center">
      <div className="mx-auto w-full max-w-md rounded-2xl bg-white p-8 shadow-[0_20px_40px_rgba(15,31,23,0.12)]">
        {/* Icon */}
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 size={32} className="text-green-600" />
        </div>

        <h2 className="font-heading text-2xl font-bold text-[var(--color-forest-green)]">
          ¡Pedido recibido!
        </h2>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          Gracias, <strong>{shipping.nombre}</strong>. Te contactaremos al correo{' '}
          <strong>{shipping.correo}</strong> para coordinar el envío y confirmar
          el pago.
        </p>

        {/* Order number */}
        <div className="mt-5 rounded-xl bg-[var(--color-soft-sand)]/60 px-5 py-4">
          <p className="text-[10px] font-extrabold uppercase tracking-widest text-[var(--color-warm-earth)]">
            Número de pedido
          </p>
          <p className="font-heading mt-1 text-3xl font-bold text-[var(--color-forest-green)]">
            {orderNum}
          </p>
        </div>

        {/* WhatsApp notice */}
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[var(--color-forest-green)]/10 bg-[var(--color-soft-sand)]/30 px-4 py-3 text-left text-sm text-[var(--color-text-secondary)]">
          <Package size={16} className="mt-0.5 shrink-0 text-[var(--color-forest-green)]" />
          <span>
            Nos comunicaremos por WhatsApp al{' '}
            <strong>{shipping.telefono}</strong> para confirmar el envío y el
            método de pago.
          </span>
        </div>

        <div className="mt-6 grid gap-3">
          <button
            type="button"
            onClick={resetStore}
            className="btn-primary w-full py-2.5"
          >
            Seguir comprando
          </button>
          <button
            type="button"
            onClick={onBack}
            className="w-full rounded-xl border border-[var(--color-forest-green)]/20 py-2.5 text-sm font-semibold text-[var(--color-forest-green)] transition-colors hover:bg-[var(--color-soft-sand)]"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    </div>
  )
}
