import type { CSSProperties, ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'section'
}

export function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const { ref, isInView } = useInView(0.1)
  const Tag = as

  return (
    <Tag
      ref={ref as never}
      className={[className, 'reveal', isInView ? 'revealed' : ''].filter(Boolean).join(' ')}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  )
}
