import { BadgeCheck, Building2, Clock3, LoaderCircle, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Reveal } from './Reveal'

type FormValues = {
  company: string
  contact: string
  email: string
  phone?: string
  industry: string
  product: string
  message: string
  volumeRange: string
  volume?: string
  consent: boolean
}

const PROOF_ITEMS = [
  {
    icon: BadgeCheck,
    title: 'Proyecto Universitario',
    detail: 'Respaldo tecnico de Universidad Continental',
  },
  {
    icon: Building2,
    title: '500+ Toneladas / mes',
    detail: 'Capacidad de gestion en economia circular',
  },
  {
    icon: ShieldCheck,
    title: '95% Reduccion',
    detail: 'Disminucion de residuos en vertederos',
  },
  {
    icon: Clock3,
    title: 'Respuesta en 24h',
    detail: 'Atencion comercial para cuentas B2B',
  },
]

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      volumeRange: '',
      industry: '',
      product: '',
      consent: false,
    },
  })

  const onSubmit = async (data: FormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 1200))
    console.log('B2B Lead:', data)
    setSubmitted(true)
    reset()
  }

  const inputClass =
    'w-full rounded-[10px] border bg-white px-4 py-3 text-sm outline-none transition focus:border-[var(--color-forest-green)]'

  return (
    <section id="contacto" className="section-padding bg-white px-5 sm:px-8">
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="section-head mx-auto max-w-3xl text-center" as="section">
          <p className="eyebrow">Relacion Comercial</p>
          <h2 className="section-title">Consulta B2B</h2>
          <p className="section-subtitle">
            Contactanos para volumenes mayoristas y alianzas de suministro.
          </p>
        </Reveal>

        <Reveal className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PROOF_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <article key={item.title} className="proof-card">
                <span className="proof-icon">
                  <Icon size={18} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            )
          })}
        </Reveal>

        <Reveal className="enterprise-form mx-auto max-w-3xl rounded-xl p-7 md:p-10">
          {submitted && (
            <p className="mb-5 rounded-lg border border-green-600/20 bg-green-50 px-4 py-3 text-sm text-green-800">
              Consulta enviada con exito. Nuestro equipo comercial le respondera
              en menos de 24 horas habiles.
            </p>
          )}

          <form className="space-y-7" onSubmit={handleSubmit(onSubmit)} noValidate>
            <section className="form-block">
              <p className="form-block-title">Datos de Empresa</p>
              <div className="grid gap-5 md:grid-cols-2">
                <label className="field-wrap">
                  Nombre de Empresa <span>*</span>
                  <input
                    type="text"
                    className={`${inputClass} ${errors.company ? 'border-red-500' : 'border-black/10'}`}
                    placeholder="Tu empresa"
                    {...register('company', { required: 'Este campo es obligatorio' })}
                  />
                  {errors.company && <small>{errors.company.message}</small>}
                </label>

                <label className="field-wrap">
                  Persona de Contacto <span>*</span>
                  <input
                    type="text"
                    className={`${inputClass} ${errors.contact ? 'border-red-500' : 'border-black/10'}`}
                    {...register('contact', { required: 'Este campo es obligatorio' })}
                  />
                  {errors.contact && <small>{errors.contact.message}</small>}
                </label>

                <label className="field-wrap">
                  Email Corporativo <span>*</span>
                  <input
                    type="email"
                    className={`${inputClass} ${errors.email ? 'border-red-500' : 'border-black/10'}`}
                    {...register('email', {
                      required: 'Ingrese un correo corporativo',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Formato de email invalido',
                      },
                    })}
                  />
                  {errors.email && <small>{errors.email.message}</small>}
                </label>

                <label className="field-wrap">
                  Telefono
                  <input
                    type="tel"
                    className={`${inputClass} border-black/10`}
                    {...register('phone')}
                  />
                </label>
              </div>
            </section>

            <section className="form-block">
              <p className="form-block-title">Necesidad Comercial</p>

              <div className="grid gap-5 md:grid-cols-2">
                <label className="field-wrap">
                  Industria <span>*</span>
                  <select
                    className={`${inputClass} ${errors.industry ? 'border-red-500' : 'border-black/10'}`}
                    {...register('industry', { required: 'Seleccione su industria' })}
                  >
                    <option value="">Seleccione una industria</option>
                    <option value="agroexportacion">Agroexportacion</option>
                    <option value="produccion-animal">Produccion Animal</option>
                    <option value="distribucion-insumos">Distribucion de Insumos</option>
                    <option value="municipal">Gestion Municipal</option>
                    <option value="otros">Otros</option>
                  </select>
                  {errors.industry && <small>{errors.industry.message}</small>}
                </label>

                <label className="field-wrap">
                  Producto de Interes <span>*</span>
                  <select
                    className={`${inputClass} ${errors.product ? 'border-red-500' : 'border-black/10'}`}
                    {...register('product', { required: 'Seleccione un producto' })}
                  >
                    <option value="">Seleccione una opcion</option>
                    <option value="verdigrow">VerdiGrow Humus</option>
                    <option value="lomfeed">LomFeed Protein</option>
                    <option value="redwing">RedWing Worms</option>
                    <option value="general">Consulta General</option>
                  </select>
                  {errors.product && <small>{errors.product.message}</small>}
                </label>
              </div>

              <label className="field-wrap mt-5">
                Rango de Volumen Mensual <span>*</span>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { label: 'Menos de 1t', value: 'lt-1' },
                    { label: '1 a 5t', value: '1-5' },
                    { label: '5 a 20t', value: '5-20' },
                    { label: 'Mas de 20t', value: 'gt-20' },
                  ].map((range) => (
                    <label key={range.value} className="volume-chip">
                      <input
                        type="radio"
                        value={range.value}
                        {...register('volumeRange', {
                          required: 'Seleccione un rango de volumen',
                        })}
                      />
                      <span>{range.label}</span>
                    </label>
                  ))}
                </div>
                {errors.volumeRange && <small>{errors.volumeRange.message}</small>}
              </label>

              <label className="field-wrap mt-5">
                Volumen Estimado (opcional)
                <input
                  type="text"
                  className={`${inputClass} border-black/10`}
                  placeholder="Ej: 3.5 toneladas"
                  {...register('volume')}
                />
              </label>
            </section>

            <section className="form-block">
              <p className="form-block-title">Contexto y Confirmacion</p>

              <label className="field-wrap">
                Mensaje <span>*</span>
                <textarea
                  rows={4}
                  className={`${inputClass} ${errors.message ? 'border-red-500' : 'border-black/10'} resize-none`}
                  maxLength={420}
                  placeholder="Cuentenos sobre sus necesidades..."
                  {...register('message', {
                    required: 'Este campo es obligatorio',
                    minLength: {
                      value: 12,
                      message: 'Detalle un poco mas su requerimiento',
                    },
                  })}
                />
                {errors.message && <small>{errors.message.message}</small>}
              </label>

              <label className="consent-wrap mt-4">
                <input
                  type="checkbox"
                  {...register('consent', {
                    required: 'Debe aceptar el tratamiento de datos para continuar',
                  })}
                />
                <span>
                  Acepto el tratamiento de datos para fines comerciales y contacto
                  tecnico.
                </span>
              </label>
              {errors.consent && <p className="mt-2 text-xs font-semibold text-red-700">{errors.consent.message}</p>}
            </section>

            <button
              type="submit"
              className="btn-primary w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="inline-flex items-center justify-center gap-2">
                  <LoaderCircle size={18} className="animate-spin" /> Enviando...
                </span>
              ) : (
                'Enviar Consulta'
              )}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
