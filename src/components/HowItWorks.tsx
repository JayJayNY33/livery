import { t } from '../lib/i18n'
import { Phone } from 'lucide-react'
import { PHONES } from '../data/site'

const CALL_OFFICE = t({ en: 'Call our office', es: 'Llame a nuestra oficina' })

const STEPS = t({
  en: [
    {
      title: 'Call Fast Track first',
      body: 'Call our office to see if we can set up your ride on the date and time you need. Then start the next steps.',
      action: { phone: PHONES.main, label: CALL_OFFICE },
    },
    {
      title: 'Arrange your transportation',
      body: 'Contact MAS at least 3 days before your appointment to arrange an eligible Medicaid trip.',
      action: { phone: PHONES.mas, label: 'Call MAS' },
    },
    {
      title: 'Request Fast Track',
      body: 'Ask whether Fast Track Car Service can be assigned as your preferred provider.',
      action: null,
    },
    {
      title: 'Confirm your ride',
      body: 'Contact our office to confirm the transportation arrangements, pickup instructions, and special requirements.',
      action: { phone: PHONES.main, label: CALL_OFFICE },
    },
  ],
  es: [
    {
      title: 'Primero, llame a Fast Track',
      body: 'Llame a nuestra oficina para ver si podemos programar su viaje en la fecha y hora que necesita. Luego siga los próximos pasos.',
      action: { phone: PHONES.main, label: CALL_OFFICE },
    },
    {
      title: 'Coordine su transporte',
      body: 'Comuníquese con MAS al menos 3 días antes de su cita para coordinar un viaje elegible de Medicaid.',
      action: { phone: PHONES.mas, label: 'Llame a MAS' },
    },
    {
      title: 'Pida a Fast Track',
      body: 'Pregunte si pueden asignar a Fast Track Car Service como su proveedor preferido.',
      action: null,
    },
    {
      title: 'Confirme su viaje',
      body: 'Comuníquese con nuestra oficina para confirmar los detalles del transporte, las instrucciones de recogida y cualquier necesidad especial.',
      action: { phone: PHONES.main, label: CALL_OFFICE },
    },
  ],
})

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="on-navy relative overflow-hidden bg-navy-900 py-20 text-white sm:py-28"
    >
      <div className="planner-rules-navy pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 id="how-title" className="text-[clamp(2.1rem,4vw,3.25rem)] font-bold leading-[1.05]">
              {t({ en: 'How it works', es: 'Cómo funciona' })}
            </h2>
            <p className="mt-5 max-w-xl text-lg text-route-100/85">
              {t({
                en: 'Start with a quick call to us. Medicaid rides on Long Island are then scheduled through Medical Answering Services (MAS). Here is how to get Fast Track as your provider.',
                es: 'Empiece con una llamada rápida a nosotros. Luego, los viajes de Medicaid en Long Island se programan a través de Medical Answering Services (MAS). Así puede tener a Fast Track como su proveedor.',
              })}
            </p>
          </div>
          <a
            href={PHONES.mas.href}
            className="group inline-flex items-center gap-4 self-start rounded-2xl border border-white/15 bg-white/5 px-5 py-4 transition-colors hover:border-route-300/60 hover:bg-white/10 lg:self-end"
          >
            <span className="inline-flex size-11 items-center justify-center rounded-full bg-route-600">
              <Phone aria-hidden="true" className="size-5" />
            </span>
            <span>
              <span className="block text-small text-route-100/80">{t({ en: 'MAS scheduling', es: 'Citas con MAS' })}</span>
              <span className="tabular block font-display text-2xl font-semibold tracking-[-0.01em]">
                {PHONES.mas.display}
              </span>
            </span>
          </a>
        </div>

        <ol className="mt-14 grid gap-10 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative pl-16 lg:pl-0">
              {i < STEPS.length - 1 && (
                <span className="absolute bottom-[-2.5rem] left-6 top-14 w-px bg-route-300/40 lg:hidden" aria-hidden="true" />
              )}
              <div className="absolute left-0 top-0 lg:static lg:mb-6 lg:flex lg:items-center lg:gap-4" aria-hidden="true">
                <span className="tabular flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-route-300 font-display text-xl font-bold text-white">
                  {i + 1}
                </span>
                {i < STEPS.length - 1 && <span className="hidden h-px flex-1 bg-route-300/40 lg:block" />}
              </div>
              <h3 className="pt-2.5 text-title font-semibold lg:pt-0">
                <span className="sr-only">{t({ en: 'Step', es: 'Paso' })} {i + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-2 max-w-[34ch] text-route-100/85">{step.body}</p>
              {step.action && (
                <a
                  href={step.action.phone.href}
                  className="mt-3 inline-flex min-h-11 items-center gap-2 font-bold text-route-300 underline decoration-route-300/40 underline-offset-4 hover:text-white"
                >
                  {step.action.label}: <span className="tabular">{step.action.phone.display}</span>
                </a>
              )}
            </li>
          ))}
        </ol>

        <p className="mt-12 max-w-[52ch] text-body text-route-100/90">
          {t({
            en: 'Provider selection and transportation are subject to MAS authorization, assignment, and availability.',
            es: 'La selección del proveedor y el transporte dependen de la autorización, asignación y disponibilidad de MAS.',
          })}
        </p>

      </div>
    </section>
  )
}
