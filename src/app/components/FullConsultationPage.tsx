import { ArrowLeft, LoaderCircle } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Reveal } from './Reveal'

type FullConsultationValues = {
  empresa: string
  contacto: string
  email: string
  telefono?: string
  rubro: string
  producto: string
  volumen: string
  mensaje: string
  consentimiento: boolean
}

type FullConsultationPageProps = {
  onBack: () => void
}

export function FullConsultationPage({ onBack }: FullConsultationPageProps) {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FullConsultationValues>({
    defaultValues: {
      rubro: '',
      producto: '',
      volumen: '',
      consentimiento: false,
    },
  })

  const onSubmit = async (data: FullConsultationValues) => {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    console.log('Consulta completa:', data)
    setSubmitted(true)
    reset()
  }

  const inputClass =
    'w-full rounded-[10px] border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-[var(--color-forest-green)]'

  return (
    <section className="section-padding bg-[var(--color-soft-sand)] px-5 sm:px-8">
      <div className="mx-auto max-w-[980px]">
        <Reveal className="mb-8">
          <button
            type="button"
            onClick={onBack}
            className="mb-5 inline-flex items-center gap-2 rounded-lg border border-[var(--color-forest-green)]/20 bg-white px-4 py-2 text-sm font-semibold text-[var(--color-forest-green)] transition-colors hover:bg-[var(--color-soft-sand)]"
          >
            <ArrowLeft size={16} />
            Volver al inicio
          </button>

          <p className="eyebrow">Atención Comercial</p>
          <h1 className="section-title">Consulta completa para compras y abastecimiento</h1>
          <p className="section-subtitle">
            Este formulario nos ayuda a preparar una propuesta personalizada para tu operación en Perú.
          </p>
        </Reveal>

        <Reveal className="enterprise-form rounded-xl p-7 md:p-10">
          {submitted && (
            <p className="mb-5 rounded-lg border border-green-600/20 bg-green-50 px-4 py-3 text-sm text-green-800">
              Tu consulta fue enviada con éxito. Te contactaremos dentro de las próximas 24 horas hábiles.
            </p>
          )}

          <form className="space-y-7" onSubmit={handleSubmit(onSubmit)} noValidate>
            <section className="form-block">
              <p className="form-block-title">Datos principales</p>
              <div className="grid gap-5 md:grid-cols-2">
                <label className="field-wrap">
                  Empresa <span>*</span>
                  <input
                    type="text"
                    className={`${inputClass} ${errors.empresa ? 'border-red-500' : ''}`}
                    {...register('empresa', { required: 'Este campo es obligatorio' })}
                  />
                  {errors.empresa && <small>{errors.empresa.message}</small>}
                </label>

                <label className="field-wrap">
                  Persona de contacto <span>*</span>
                  <input
                    type="text"
                    className={`${inputClass} ${errors.contacto ? 'border-red-500' : ''}`}
                    {...register('contacto', { required: 'Este campo es obligatorio' })}
                  />
                  {errors.contacto && <small>{errors.contacto.message}</small>}
                </label>

                <label className="field-wrap">
                  Correo electrónico <span>*</span>
                  <input
                    type="email"
                    className={`${inputClass} ${errors.email ? 'border-red-500' : ''}`}
                    {...register('email', {
                      required: 'Ingresa un correo válido',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Formato de correo inválido',
                      },
                    })}
                  />
                  {errors.email && <small>{errors.email.message}</small>}
                </label>

                <label className="field-wrap">
                  Teléfono o WhatsApp
                  <input type="tel" className={inputClass} {...register('telefono')} />
                </label>
              </div>
            </section>

            <section className="form-block">
              <p className="form-block-title">Necesidad comercial</p>
              <div className="grid gap-5 md:grid-cols-2">
                <label className="field-wrap">
                  Rubro <span>*</span>
                  <select
                    className={`${inputClass} ${errors.rubro ? 'border-red-500' : ''}`}
                    {...register('rubro', { required: 'Selecciona tu rubro' })}
                  >
                    <option value="">Selecciona una opción</option>
                    <option value="agricultura">Agricultura</option>
                    <option value="vivero">Vivero</option>
                    <option value="distribucion">Distribución de insumos</option>
                    <option value="municipal">Gestión municipal</option>
                    <option value="otro">Otro</option>
                  </select>
                  {errors.rubro && <small>{errors.rubro.message}</small>}
                </label>

                <label className="field-wrap">
                  Producto de interés <span>*</span>
                  <select
                    className={`${inputClass} ${errors.producto ? 'border-red-500' : ''}`}
                    {...register('producto', { required: 'Selecciona un producto' })}
                  >
                    <option value="">Selecciona una opción</option>
                    <option value="humus">Humus de Lombriz</option>
                    <option value="lombrices">Lombrices Secas</option>
                  </select>
                  {errors.producto && <small>{errors.producto.message}</small>}
                </label>
              </div>

              <label className="field-wrap mt-5">
                Volumen aproximado mensual <span>*</span>
                <select
                  className={`${inputClass} ${errors.volumen ? 'border-red-500' : ''}`}
                  {...register('volumen', { required: 'Selecciona un rango de volumen' })}
                >
                  <option value="">Selecciona un rango</option>
                  <option value="menor-1">Menor a 1 tonelada</option>
                  <option value="1-5">1 a 5 toneladas</option>
                  <option value="5-20">5 a 20 toneladas</option>
                  <option value="mas-20">Más de 20 toneladas</option>
                </select>
                {errors.volumen && <small>{errors.volumen.message}</small>}
              </label>

              <label className="field-wrap mt-5">
                Detalle de tu consulta <span>*</span>
                <textarea
                  rows={5}
                  className={`${inputClass} ${errors.mensaje ? 'border-red-500' : ''} resize-none`}
                  placeholder="Cuéntanos cómo planeas usar el producto, plazos y ciudad de entrega"
                  {...register('mensaje', {
                    required: 'Este campo es obligatorio',
                    minLength: {
                      value: 12,
                      message: 'Agrega un poco más de detalle',
                    },
                  })}
                />
                {errors.mensaje && <small>{errors.mensaje.message}</small>}
              </label>
            </section>

            <section className="form-block">
              <label className="consent-wrap">
                <input
                  type="checkbox"
                  {...register('consentimiento', {
                    required: 'Debes aceptar el tratamiento de datos',
                  })}
                />
                <span>
                  Acepto el tratamiento de datos para fines de cotización, coordinación logística y contacto comercial.
                </span>
              </label>
              {errors.consentimiento && (
                <p className="mt-2 text-xs font-semibold text-red-700">{errors.consentimiento.message}</p>
              )}
            </section>

            <button type="submit" className="btn-primary w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <span className="inline-flex items-center justify-center gap-2">
                  <LoaderCircle size={18} className="animate-spin" /> Enviando...
                </span>
              ) : (
                'Enviar consulta completa'
              )}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
