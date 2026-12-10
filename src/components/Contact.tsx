import { t } from '../lib/i18n'
import { CalendarRange, Mail, Phone, PhoneCall, Siren } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { EMAIL, EMAIL_HREF, EMERGENCY, OWNER_LABEL, OWNER_PHONE, PHONES } from '../data/site'

const EMAIL_LABEL = t({ en: 'Email', es: 'Correo electrónico' })

const LINES: { label: string; display: string; href: string; note: string; icon: LucideIcon; primary?: boolean }[] = [
  { ...PHONES.main, note: t({ en: 'Rides, scheduling, and questions', es: 'Viajes, citas y preguntas' }), icon: PhoneCall, primary: true },
  { ...PHONES.secondary, note: t({ en: 'If the main line is busy', es: 'Si la línea principal está ocupada' }), icon: Phone },
  ...(OWNER_PHONE
    ? [{ ...OWNER_PHONE, label: OWNER_LABEL, note: t({ en: 'For problems with a ride in progress', es: 'Para problemas con un viaje en curso' }), icon: Siren }]
    : []),
  {
    ...PHONES.mas,
    note: t({
      en: 'After calling us, arrange your Medicaid trip and ask for Fast Track',
      es: 'Después de llamarnos, coordine su viaje de Medicaid y pida a Fast Track',
    }),
    icon: CalendarRange,
  },
  { label: EMAIL_LABEL, display: EMAIL, href: EMAIL_HREF, note: t({ en: 'For non-urgent questions', es: 'Para preguntas que no son urgentes' }), icon: Mail },
]

/** Contact numbers in columns, then the 911 notice. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="on-navy relative overflow-hidden bg-navy-900 py-20 text-white sm:py-24">
      <div className="planner-rules-navy pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="contact-title" className="text-[clamp(2.1rem,4vw,3.25rem)] font-bold leading-[1.05]">
          {t({ en: 'Contact us', es: 'Contáctenos' })}
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-route-100/85">
          {t({
            en: 'Call our office to ask about a ride, confirm a pickup, or set up recurring transportation.',
            es: 'Llame a nuestra oficina para preguntar por un viaje, confirmar una recogida o programar transporte recurrente.',
          })}
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LINES.map(({ label, display, href, note, icon: Icon, primary }) => (
            <li key={label} className="min-w-0">
              <a
                href={href}
                className={`flex h-full flex-col gap-3 whitespace-normal rounded-2xl p-6 transition-colors duration-200 ${
                  primary
                    ? 'bg-route-600 hover:bg-route-500'
                    : 'border border-white/12 bg-white/[0.04] hover:border-route-300/50 hover:bg-white/[0.08]'
                }`}
              >
                <span
                  className={`inline-flex size-11 items-center justify-center rounded-full ${
                    primary ? 'bg-white text-route-700' : 'bg-navy-800 text-brand-red'
                  }`}
                >
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span className="font-bold">{label}</span>
                <span
                  className={`block font-display font-semibold tracking-[-0.01em] ${
                    label === EMAIL_LABEL ? 'break-words text-lg' : 'tabular whitespace-nowrap text-2xl'
                  }`}
                >
                  {label === EMAIL_LABEL ? (
                    <>
                      {display.split('@')[0]}
                      <wbr />@{display.split('@')[1]}
                    </>
                  ) : (
                    display
                  )}
                </span>
                <span className={`text-small ${primary ? 'text-white/85' : 'text-route-100/75'}`}>{note}</span>
              </a>
            </li>
          ))}
        </ul>

        <div
          role="note"
          aria-label={t({ en: 'Medical emergency', es: 'Emergencia médica' })}
          className="mt-6 flex flex-col gap-5 rounded-2xl border-2 border-white/25 bg-white/[0.06] px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8"
        >
          <div>
            <p className="font-display text-[clamp(1.5rem,3vw,2.1rem)] font-bold leading-tight">
              {t({ en: 'Medical emergency? Call 911.', es: '¿Emergencia médica? Llame al 911.' })}
            </p>
            <p className="mt-1 text-lg font-bold text-white/90">
              {t({ en: 'Fast Track is not an ambulance service.', es: 'Fast Track no es un servicio de ambulancia.' })}
            </p>
          </div>
          <a
            href={EMERGENCY.href}
            className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-xl border-2 border-white px-7 py-4 text-xl font-bold text-white transition-colors hover:bg-white hover:text-navy-900"
          >
            <Phone aria-hidden="true" className="size-6" strokeWidth={2.4} /> {t({ en: 'Call 911', es: 'Llamar al 911' })}
          </a>
        </div>
      </div>
    </section>
  )
}
