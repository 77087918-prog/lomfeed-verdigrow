import { createContext, useContext } from 'react'
import type { Product } from './data'

export type CartLine = {
  product: Product
  qty: number
}

export type CartContextValue = {
  lines: CartLine[]
  count: number
  total: number
  isOpen: boolean
  toast: string | null
  add: (product: Product) => void
  remove: (id: string) => void
  setQty: (id: string, qty: number) => void
  clear: () => void
  open: () => void
  close: () => void
}

export const CartContext = createContext<CartContextValue | null>(null)

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart debe usarse dentro de CartProvider')
  }
  return context
}

export function formatSoles(value: number) {
  return `S/ ${value.toFixed(2)}`
}
