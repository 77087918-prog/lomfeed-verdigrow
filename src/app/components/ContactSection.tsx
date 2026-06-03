import { LoaderCircle, MessageSquareText } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Reveal } from './Reveal'

type ContactSectionProps = {
  onOpenFullConsultation: () => void
}

type QuickConsultationValues = {
  nombre: string
  correo: string
  consulta: string
}

export function ContactSection({ onOpenFullConsultation }: ContactSectionProps) {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuickConsultationValues>()

  const inputClass =
    'w-full rounded-[10px] border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-[var(--color-forest-green)]'

  const onSubmit = async (data: QuickConsultationValues) => {
    await new Promise((resolve) => setTimeout(resolve, 700))
    console.log('Consulta rápida:', data)
    setSubmitted(true)
    reset()
  }

  return (
    <section id="contacto" className="section-padding soil-pattern bg-white px-5 sm:px-8">
      <div className="mx-auto max-w-[960px]">
        <Reveal className="section-head mx-auto max-w-3xl text-center" as="section">
          <p className="eyebrow">Consulta rápida</p>
          <h2 className="section-title">Déjanos tu consulta en menos de 1 minuto</h2>
          <p className="section-subtitle">
            Si necesitas una cotización completa y detallada, puedes abrir el formulario avanzado.
          </p>
        </Reveal>

        <Reveal className="enterprise-form rounded-xl p-7 md:p-10">
          {submitted && (
            <p className="mb-5 rounded-lg border border-green-600/20 bg-green-50 px-4 py-3 text-sm text-green-800">
              Mensaje enviado. Te contactaremos a la brevedad.
            </p>
          )}

          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
            <label className="field-wrap">
              Nombre <span>*</span>
              <input
                type="text"
                className={`${inputClass} ${errors.nombre ? 'border-red-500' : ''}`}
                {...register('nombre', { required: 'Este campo es obligatorio' })}
              />
              {errors.nombre && <small>{errors.nombre.message}</small>}
            </label>

            <label className="field-wrap">
              Correo electrónico <span>*</span>
              <input
                type="email"
                className={`${inputClass} ${errors.correo ? 'border-red-500' : ''}`}
                {...register('correo', {
                  required: 'Ingresa un correo válido',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Formato de correo inválido',
                  },
                })}
              />
              {errors.correo && <small>{errors.correo.message}</small>}
            </label>

            <label className="field-wrap">
              ¿Qué necesitas? <span>*</span>
              <textarea
                rows={4}
                className={`${inputClass} ${errors.consulta ? 'border-red-500' : ''} resize-none`}
                placeholder="Ejemplo: necesito 500 kg de humus para envío en Huancayo"
                {...register('consulta', {
                  required: 'Este campo es obligatorio',
                  minLength: {
                    value: 10,
                    message: 'Agrega un poco más de detalle',
                  },
                })}
              />
              {errors.consulta && <small>{errors.consulta.message}</small>}
            </label>

            <div className="grid gap-3 pt-2 sm:grid-cols-2">
              <button type="submit" className="btn-primary w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  <span className="inline-flex items-center justify-center gap-2">
                    <LoaderCircle size={18} className="animate-spin" /> Enviando...
                  </span>
                ) : (
                  'Enviar consulta rápida'
                )}
              </button>

              <button
                type="button"
                onClick={onOpenFullConsultation}
                className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] border border-[var(--color-forest-green)]/25 bg-white px-4 py-3 text-sm font-semibold text-[var(--color-forest-green)] transition-colors hover:bg-[var(--color-soft-sand)]"
              >
                <MessageSquareText size={16} />
                Abrir consulta completa
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
