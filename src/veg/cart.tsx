import { useCallback, useMemo, useState, type ReactNode } from 'react'
import type { Product } from './data'
import { CartContext, type CartContextValue, type CartLine } from './cartContext'

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const flashToast = useCallback((message: string) => {
    setToast(message)
    window.setTimeout(() => setToast((current) => (current === message ? null : current)), 2600)
  }, [])

  const add = useCallback(
    (product: Product) => {
      setLines((current) => {
        const existing = current.find((line) => line.product.id === product.id)
        if (existing) {
          return current.map((line) =>
            line.product.id === product.id ? { ...line, qty: line.qty + 1 } : line,
          )
        }
        return [...current, { product, qty: 1 }]
      })
      flashToast(`${product.name} agregado a tu canasta`)
    },
    [flashToast],
  )

  const remove = useCallback((id: string) => {
    setLines((current) => current.filter((line) => line.product.id !== id))
  }, [])

  const setQty = useCallback((id: string, qty: number) => {
    setLines((current) =>
      current
        .map((line) => (line.product.id === id ? { ...line, qty } : line))
        .filter((line) => line.qty > 0),
    )
  }, [])

  const clear = useCallback(() => setLines([]), [])
  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((sum, line) => sum + line.qty, 0)
    const total = lines.reduce((sum, line) => sum + line.qty * line.product.price, 0)
    return { lines, count, total, isOpen, toast, add, remove, setQty, clear, open, close }
  }, [lines, isOpen, toast, add, remove, setQty, clear, open, close])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
