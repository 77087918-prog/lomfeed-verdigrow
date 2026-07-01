import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { Reveal } from './Reveal'

type FaqItem = {
  q: string
  a: string
}

const FAQ_ITEMS: FaqItem[] = [
  {
    q: '¿Cuál es el volumen mínimo de compra?',
    a: 'Para humus trabajamos desde 25 kg en tienda y desde 500 kg para pedidos de volumen. Para las Lombrices Secas trabajamos desde envases de 250 g en tienda y presentaciones de mayor volumen para pedidos frecuentes.',
  },
  {
    q: '¿Los productos cuentan con análisis de laboratorio certificados?',
    a: 'Sí. Cada lote de humus incluye ficha técnica con parámetros de materia orgánica, pH y humedad. Las lombrices se entregan con protocolo de manejo y trazabilidad de origen.',
  },
  {
    q: '¿Ofrecen muestras técnicas antes de formalizar una compra?',
    a: 'Sí. Podemos enviar kits de prueba de humus y lotes pequeños de lombrices para validación en campo. El costo de envío se coordina según ciudad de destino.',
  },
  {
    q: '¿Realizan envíos a nivel nacional?',
    a: 'Sí, despachamos desde Huancayo hacia todo el Perú. El tiempo de entrega depende del volumen, tipo de producto y destino final.',
  },
  {
    q: '¿Cuáles son los métodos de pago?',
    a: 'La tienda demo simula la compra en front-end. En operación real trabajamos con transferencia bancaria, Yape/Plin y facturación para empresas según evaluación comercial.',
  },
  {
    q: '¿Qué diferencia al humus de Q\'omer Allpa?',
    a: 'Nuestro humus proviene de vermicompostaje controlado con Eisenia foetida, logrando mejor estabilidad biológica y alta actividad microbiana. Cada lote conserva trazabilidad desde el insumo hasta la entrega.',
  },
]

function FaqItem({ item, isOpen, onToggle }: { item: FaqItem; isOpen: boolean; onToggle: () => void }) {
  return (
    <article className="border-b border-[var(--color-forest-green)]/10 last:border-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-start justify-between gap-4 py-5 text-left"
      >
        <span className="text-[0.97rem] font-semibold text-[var(--color-forest-green)]">
          {item.q}
        </span>
        <ChevronDown
          size={20}
          className={[
            'mt-0.5 shrink-0 text-[var(--color-warm-earth)] transition-transform duration-300',
            isOpen ? 'rotate-180' : '',
          ].join(' ')}
        />
      </button>
      <div
        className={[
          'overflow-hidden transition-all duration-300',
          isOpen ? 'max-h-96 pb-5' : 'max-h-0',
        ].join(' ')}
      >
        <p className="body-copy text-sm leading-relaxed">{item.a}</p>
      </div>
    </article>
  )
}

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(null)

  const toggle = (index: number) => setOpen((prev) => (prev === index ? null : index))

  return (
    <section className="section-padding bg-white px-5 sm:px-8">
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="section-head mx-auto max-w-3xl text-center" as="section">
          <p className="eyebrow">Preguntas Frecuentes</p>
          <h2 className="section-title">Lo que los compradores preguntan</h2>
          <p className="section-subtitle">
            Respuestas claras para compras directas, pedidos por volumen y logística en Perú.
          </p>
        </Reveal>

        <Reveal className="mx-auto max-w-3xl divide-y-0 rounded-2xl border border-[var(--color-forest-green)]/10 bg-[var(--color-soft-sand)]/40 px-6 py-2">
          {FAQ_ITEMS.map((item, index) => (
            <FaqItem
              key={item.q}
              item={item}
              isOpen={open === index}
              onToggle={() => toggle(index)}
            />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
