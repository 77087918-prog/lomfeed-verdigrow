import { Calculator, Leaf, ShoppingBag, Sprout, Tractor, Wrench, type LucideIcon } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Reveal } from './Reveal'

type UseCase = {
  id: string
  label: string
  kg_per_m2: number
  Icon: LucideIcon
}

type Variant = {
  id: string
  label: string
  kg: number
  price: number
}

type ComboItem = {
  id: string
  label: string
  kg: number
  qty: number
  unitPrice: number
  total: number
}

const USE_CASES: UseCase[] = [
  { id: 'mantenimiento', label: 'Mantenimiento', kg_per_m2: 1, Icon: Wrench },
  { id: 'huerto', label: 'Huerto / Jardín', kg_per_m2: 2, Icon: Sprout },
  { id: 'intensivo', label: 'Cultivo intensivo', kg_per_m2: 3, Icon: Tractor },
  { id: 'restauracion', label: 'Restauración de suelo', kg_per_m2: 4, Icon: Leaf },
]

const HUMUS_VARIANTS: Variant[] = [
  { id: 'h5', label: 'Bolsa 5 kg', kg: 5, price: 18 },
  { id: 'h25', label: 'Bolsa 25 kg', kg: 25, price: 75 },
  { id: 'h50', label: 'Saco 50 kg', kg: 50, price: 135 },
  { id: 'h100', label: 'Saco 100 kg', kg: 100, price: 240 },
]

function getBestCombo(needed: number): ComboItem[] {
  if (needed <= 0) return []

  const sorted = [...HUMUS_VARIANTS].sort((a, b) => b.kg - a.kg)
  const smallest = sorted[sorted.length - 1]
  const nonSmallest = sorted.slice(0, -1)
  let remaining = needed
  const combo: ComboItem[] = []

  // Fill with larger presentations first.
  for (const v of nonSmallest) {
    if (remaining <= 0) break
    const qty = Math.floor(remaining / v.kg)
    if (qty > 0) {
      combo.push({
        id: v.id,
        label: v.label,
        kg: v.kg,
        qty,
        unitPrice: v.price,
        total: qty * v.price,
      })
      remaining -= qty * v.kg
    }
  }

  // Resolve remainder in a single line to avoid duplicated variants.
  if (remaining > 0) {
    const qty = Math.ceil(remaining / smallest.kg)
    combo.push({
      id: smallest.id,
      label: smallest.label,
      kg: smallest.kg,
      qty,
      unitPrice: smallest.price,
      total: qty * smallest.price,
    })
  }

  return combo
}

export function HumusCalculator({
  onGoToStore,
}: {
  onGoToStore: () => void
}) {
  const [m2, setM2] = useState(20)
  const [useCase, setUseCase] = useState<UseCase>(USE_CASES[1])

  const needed = useMemo(() => Math.ceil(m2 * useCase.kg_per_m2), [m2, useCase])
  const combo = useMemo(() => getBestCombo(needed), [needed])
  const totalCost = useMemo(() => combo.reduce((s, c) => s + c.total, 0), [combo])
  const totalKg = useMemo(() => combo.reduce((s, c) => s + c.kg * c.qty, 0), [combo])

  return (
    <section className="section-padding bg-[var(--color-forest-green)] px-5 sm:px-8">
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="mx-auto max-w-3xl text-center" as="section">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white/80">
            <Calculator size={13} />
            Calculadora
          </div>
          <h2 className="font-heading mt-4 text-3xl font-bold text-white md:text-4xl">
            ¿Cuánto humus necesitas?
          </h2>
          <p className="mt-3 text-sm text-white/70">
            Ingresa el área de tu cultivo y el tipo de uso. Te recomendamos la
            combinación exacta.
          </p>
        </Reveal>

        <Reveal className="mt-10 overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
          <div className="grid lg:grid-cols-2">
            {/* Left: inputs */}
            <div className="p-7 sm:p-9">
              {/* Area slider */}
              <div>
                <div className="mb-3 flex items-baseline justify-between">
                  <label className="text-xs font-extrabold uppercase tracking-widest text-[var(--color-forest-green)]">
                    Área de cultivo
                  </label>
                  <span className="font-heading text-2xl font-bold text-[var(--color-forest-green)]">
                    {m2.toLocaleString('es-PE')} m²
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={2000}
                  step={1}
                  value={m2}
                  onChange={(e) => setM2(Number(e.target.value))}
                  className="calc-slider w-full"
                />
                <div className="mt-1.5 flex justify-between text-[10px] text-[var(--color-text-secondary)]">
                  <span>1 m²</span>
                  <span>500 m²</span>
                  <span>1000 m²</span>
                  <span>2000 m²</span>
                </div>
              </div>

              {/* Use case buttons */}
              <div className="mt-7">
                <p className="mb-3 text-xs font-extrabold uppercase tracking-widest text-[var(--color-forest-green)]">
                  Tipo de uso
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {USE_CASES.map((u) => {
                    const Icon = u.Icon
                    return (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => setUseCase(u)}
                      className={[
                        'flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left text-sm transition-all duration-150',
                        useCase.id === u.id
                          ? 'border-[var(--color-forest-green)] bg-[var(--color-forest-green)]/7 font-semibold text-[var(--color-forest-green)] shadow-sm'
                          : 'border-black/10 text-[var(--color-text-secondary)] hover:border-[var(--color-forest-green)]/35',
                      ].join(' ')}
                    >
                      <span className="text-lg leading-none text-[var(--color-forest-green)]">
                        <Icon size={16} />
                      </span>
                      <div>
                        <p className="text-xs font-bold">{u.label}</p>
                        <p className="text-[10px] text-[var(--color-text-secondary)]">
                          {u.kg_per_m2} kg/m²
                        </p>
                      </div>
                    </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Right: result */}
            <div className="flex flex-col justify-between bg-[var(--color-soft-sand)]/40 p-7 sm:p-9">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-[var(--color-warm-earth)]">
                  Tu recomendación
                </p>

                {/* Big number */}
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-heading text-5xl font-bold text-[var(--color-forest-green)]">
                    {needed.toLocaleString('es-PE')}
                  </span>
                  <span className="text-xl font-semibold text-[var(--color-text-secondary)]">
                    kg de humus
                  </span>
                </div>
                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                  Para <strong>{m2.toLocaleString('es-PE')} m²</strong> en uso de{' '}
                  <strong>{useCase.label.toLowerCase()}</strong>
                </p>

                {/* Combo breakdown */}
                {combo.length > 0 && (
                  <div className="mt-5 space-y-2">
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-[var(--color-warm-earth)]">
                      Combinación sugerida
                    </p>
                    {combo.map((c) => (
                      <div
                        key={c.id}
                        className="flex items-center justify-between rounded-xl border border-[var(--color-forest-green)]/10 bg-white px-4 py-2.5 text-sm"
                      >
                        <span className="font-semibold text-[var(--color-forest-green)]">
                          {c.qty}× {c.label}
                        </span>
                        <span className="font-bold text-[var(--color-warm-earth)]">
                          S/ {c.total.toFixed(2)}
                        </span>
                      </div>
                    ))}

                    <div className="flex items-center justify-between rounded-xl bg-[var(--color-forest-green)] px-4 py-3 text-sm font-bold text-white">
                      <span>
                        Total estimado ({totalKg} kg)
                      </span>
                      <span>S/ {totalCost.toFixed(2)}</span>
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={onGoToStore}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-warm-earth)] py-3 text-sm font-bold text-white transition-colors hover:bg-[var(--color-warm-earth)]/85"
              >
                <ShoppingBag size={15} />
                Ir a la tienda a comprar
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
