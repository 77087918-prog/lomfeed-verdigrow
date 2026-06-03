import { useEffect, useState } from 'react'

export type ToastItem = {
  id: string
  message: string
  icon: 'check' | 'leaf' | 'package'
}

/* Module-level shared state — no context needed */
const listeners = new Set<(t: ToastItem[]) => void>()
let queue: ToastItem[] = []

function broadcast() {
  for (const l of listeners) l([...queue])
}

export function showToast(
  message: string,
  icon: ToastItem['icon'] = 'check',
) {
  const id = `${Date.now()}-${Math.random()}`
  queue = [...queue, { id, message, icon }]
  broadcast()
  setTimeout(() => {
    queue = queue.filter((t) => t.id !== id)
    broadcast()
  }, 3200)
}

export function useToastState() {
  const [toasts, setToasts] = useState<ToastItem[]>([])
  useEffect(() => {
    listeners.add(setToasts)
    return () => {
      listeners.delete(setToasts)
    }
  }, [])
  return toasts
}
