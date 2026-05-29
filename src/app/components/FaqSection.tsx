import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { Reveal } from './Reveal'

type FaqItem = {
  q: string
  a: string
}

const FAQ_ITEMS: FaqItem[] = [
  {
    q: '¿Cuál es el volumen mínimo de pedido para clientes B2B?',
    a: 'Para VerdiGrow Humus y LomFeed Protein Meal el pedido mínimo es de 500 kg por entrega. Para RedWing Live Worms trabajamos por millar con un mínimo de 5 millares. Contáctanos para negociar contratos de suministro continuo con condiciones especiales.',
  },
  {
    q: '¿Los productos cuentan con análisis de laboratorio certificados?',
    a: 'Sí. Cada lote incluye ficha técnica con análisis bromatológico realizado en el laboratorio de la Universidad Continental. Verificamos nitrógeno total, fósforo, potasio, materia orgánica y ausencia de patógenos. Disponible bajo solicitud comercial.',
  },
  {
    q: '¿Ofrecen muestras técnicas antes de formalizar una compra?',
    a: 'Enviamos kits de muestra de 2 kg para VerdiGrow y LomFeed a compradores calificados con operación agrícola o agroindustrial verificable. El costo del envío corre por cuenta del solicitante. Solicitar vía formulario de consulta B2B.',
  },
  {
    q: '¿Realizan envíos a nivel nacional e internacional?',
    a: 'Operamos distribución a nivel nacional desde Huancayo. Para exportación tenemos experiencia en despachos fitosanitarios hacia Bolivia y Ecuador. Los plazos, embalaje y documentación se coordinan caso a caso según el destino y volumen.',
  },
  {
    q: '¿Cuáles son las condiciones de pago para empresas?',
    a: 'Aceptamos transferencia bancaria, carta de crédito y pago contra entrega para pedidos locales. Clientes con contrato de suministro mensual pueden acceder a crédito 30/60 días previa evaluación. Emitimos facturas electrónicas y guías de remisión.',
  },
  {
    q: '¿Qué distingue a VerdiGrow Humus de otros fertilizantes orgánicos del mercado?',
    a: 'A diferencia de compost convencional, VerdiGrow proviene de vermicompostaje controlado con Eisenia foetida, lo que produce humus con mayor densidad microbiana, pH estabilizado y concentración de ácidos húmicos superior al 18%. Además contamos con trazabilidad completa de insumo a producto final.',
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
            Respuestas claras para compradores mayoristas, distribuidores y empresas agropecuarias.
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
