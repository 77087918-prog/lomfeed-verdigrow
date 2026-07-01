import { X, Minus, Plus, ShoppingBasket, Trash2 } from 'lucide-react'
import { formatSoles, useCart } from '../cartContext'

export function CartDrawer() {
  const { lines, total, isOpen, close, setQty, remove, clear } = useCart()

  return (
    <>
      <div
        onClick={close}
        aria-hidden="true"
        className={[
          'fixed inset-0 z-50 bg-vv-forest-deep/45 backdrop-blur-sm transition-opacity duration-300',
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        ].join(' ')}
      />

      <aside
        className={[
          'vv-drawer fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-vv-cream shadow-2xl',
          isOpen ? 'translate-x-0' : 'translate-x-full',
        ].join(' ')}
        aria-label="Tu canasta"
      >
        <header className="flex items-center justify-between border-b border-vv-forest/10 px-6 py-5">
          <h2 className="vv-display flex items-center gap-2 text-xl font-semibold text-vv-forest-deep">
            <ShoppingBasket size={20} /> Tu canasta
          </h2>
          <button
            type="button"
            onClick={close}
            className="flex h-9 w-9 items-center justify-center rounded-full text-vv-ink-soft transition-colors hover:bg-vv-forest/8"
            aria-label="Cerrar canasta"
          >
            <X size={20} />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-vv-forest/8 text-vv-forest">
              <ShoppingBasket size={28} />
            </span>
            <p className="vv-display text-lg text-vv-forest-deep">Tu canasta está vacía</p>
            <p className="text-sm text-vv-ink-soft">
              Agrega verduras frescas del valle para empezar.
            </p>
            <button type="button" onClick={close} className="vv-btn vv-btn-solid mt-2">
              Ver la cosecha
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              {lines.map((line) => (
                <div key={line.product.id} className="flex gap-4">
                  <img
                    src={line.product.image}
                    alt={line.product.name}
                    className="h-20 w-20 shrink-0 rounded-2xl object-cover"
                  />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="vv-display font-semibold leading-tight text-vv-forest-deep">
                          {line.product.name}
                        </p>
                        <p className="text-xs text-vv-ink-soft">
                          {formatSoles(line.product.price)} / {line.product.unit}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(line.product.id)}
                        className="text-vv-ink-soft transition-colors hover:text-vv-clay"
                        aria-label={`Quitar ${line.product.name}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-3 rounded-full border border-vv-forest/15 px-2 py-1">
                        <button
                          type="button"
                          onClick={() => setQty(line.product.id, line.qty - 1)}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-vv-forest transition-colors hover:bg-vv-forest/8"
                          aria-label="Disminuir cantidad"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-5 text-center text-sm font-semibold">{line.qty}</span>
                        <button
                          type="button"
                          onClick={() => setQty(line.product.id, line.qty + 1)}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-vv-forest transition-colors hover:bg-vv-forest/8"
                          aria-label="Aumentar cantidad"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="vv-display font-semibold text-vv-forest">
                        {formatSoles(line.qty * line.product.price)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={clear}
                className="vv-label text-[0.62rem] text-vv-ink-soft underline-offset-4 hover:text-vv-clay hover:underline"
              >
                Vaciar canasta
              </button>
            </div>

            <footer className="border-t border-vv-forest/10 px-6 py-5">
              <div className="flex items-center justify-between">
                <span className="vv-label text-[0.66rem] text-vv-ink-soft">Total</span>
                <span className="vv-display text-2xl font-semibold text-vv-forest-deep">
                  {formatSoles(total)}
                </span>
              </div>
              <button type="button" className="vv-btn vv-btn-clay mt-4 w-full">
                Finalizar pedido
              </button>
              <p className="mt-3 text-center text-xs text-vv-ink-soft">
                Entrega gratuita en el Valle Sagrado desde S/ 60
              </p>
            </footer>
          </>
        )}
      </aside>
    </>
  )
}

export function CartToast() {
  const { toast } = useCart()
  if (!toast) return null

  return (
    <div className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 px-4">
      <div className="vv-toast flex items-center gap-2.5 rounded-full bg-vv-forest px-5 py-3 text-sm font-medium text-vv-cream shadow-2xl">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-vv-maize text-vv-forest-deep">
          <Plus size={13} strokeWidth={3} />
        </span>
        {toast}
      </div>
    </div>
  )
}
