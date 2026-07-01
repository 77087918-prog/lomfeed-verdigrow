import type { LucideIcon } from 'lucide-react'
import { BadgeCheck, Package, Recycle, Weight } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useInView } from '../hooks/useInView'
import { Reveal } from './Reveal'

type Stat = {
  value: number
  suffix: string
  label: string
  detail: string
  icon: LucideIcon
}

const STATS: Stat[] = [
  {
    value: 15,
    suffix: '+',
    label: 'Toneladas',
    detail: 'De residuos procesados en nuestro primer trimestre',
    icon: Weight,
  },
  {
    value: 65,
    suffix: '%',
    label: 'Reducción',
    detail: 'De residuos desviados de vertederos en Cusco',
    icon: Recycle,
  },
  {
    value: 2,
    suffix: '',
    label: 'Productos',
    detail: 'Líneas activas para huertos y pequeños productores',
    icon: Package,
  },
  {
    value: 80,
    suffix: '%',
    label: 'Proceso',
    detail: 'Certificación orgánica en tramitación',
    icon: BadgeCheck,
  },
]

function CountUp({ value, suffix, active }: { value: number; suffix: string; active: boolean }) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!active) {
      return
    }

    const duration = 1300
    const start = performance.now()

    let frame = 0
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(value * eased))

      if (progress < 1) {
        frame = window.requestAnimationFrame(step)
      }
    }

    frame = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(frame)
  }, [active, value])

  const number = useMemo(() => display.toLocaleString('es-PE'), [display])

  return (
    <p className="font-heading text-5xl font-bold text-[var(--color-soft-sand)] md:text-6xl">
      {number}
      <span className="ml-1 text-2xl text-[var(--color-terracotta)] md:text-3xl">{suffix}</span>
    </p>
  )
}

export function ImpactSection() {
  const { ref, isInView } = useInView(0.25)

  return (
    <section
      id="impacto"
      className="relative bg-[var(--color-forest-green)] px-5 pb-[calc(var(--space-section-y)+2.5rem)] pt-[calc(var(--space-section-y)+2.5rem)] text-center sm:px-8"
    >
      {/* Top wave — matches ProductsSection soft-sand */}
      <div aria-hidden="true" className="absolute inset-x-0 -top-px leading-[0]">
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" className="block h-14 w-full">
          <path d="M0,56 C360,0 1080,0 1440,56 L1440,0 L0,0 Z" fill="#f4f1de" />
        </svg>
      </div>

      <div className="mx-auto max-w-[1200px]">
        <Reveal className="section-head mx-auto max-w-3xl" as="section">
          <p className="eyebrow !text-[var(--color-terracotta)]">Impacto Medible</p>
          <h2 className="section-title !text-[var(--color-soft-sand)]">Nuestro Impacto</h2>
          <p className="section-subtitle !text-white/60">Diferenciadores que nos hacen únicos</p>
        </Reveal>

        <div ref={ref as never} className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 100}>
              <article className="rounded-2xl border border-white/10 bg-white/6 px-6 py-8 backdrop-blur-sm">
                <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[rgba(193,95,60,0.16)] text-[var(--color-terracotta)]">
                  <stat.icon size={28} strokeWidth={2} />
                </span>
                <CountUp value={stat.value} suffix={stat.suffix} active={isInView} />
                <p className="mt-3 text-sm font-semibold uppercase tracking-[0.12em] text-white/50">
                  {stat.label}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{stat.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Bottom wave — matches AcademicSection soft-sand */}
      <div aria-hidden="true" className="absolute inset-x-0 -bottom-px leading-[0]">
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" className="block h-14 w-full">
          <path d="M0,0 C360,56 1080,56 1440,0 L1440,56 L0,56 Z" fill="#f4f1de" />
        </svg>
      </div>
    </section>
  )
}
