import { LANG, t } from '../lib/i18n'
import { useId, useState } from 'react'
import type { ReactNode } from 'react'
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react'
import { PHONES } from '../data/site'

type Answer = 'yes' | 'no'
type QuestionId = 'medical' | 'getIn' | 'threeDays'

const QUESTIONS: { id: QuestionId; label: string; hint: string }[] = t({
  en: [
    {
      id: 'medical',
      label: 'Is the ride for a medical appointment?',
      hint: 'Doctor, specialist, hospital, dialysis, therapy or rehabilitation.',
    },
    {
      id: 'getIn',
      label: 'Can the passenger get in and out of a regular car on their own or with a little help?',
      hint: 'Our cars are standard sedans. Passengers can’t stay seated in a wheelchair.',
    },
    {
      id: 'threeDays',
      label: 'Is the appointment at least 3 days away?',
      hint: 'Regular rides should be arranged with MAS at least three days ahead.',
    },
  ],
  es: [
    {
      id: 'medical',
      label: '¿El viaje es para una cita médica?',
      hint: 'Médico, especialista, hospital, diálisis, terapia o rehabilitación.',
    },
    {
      id: 'getIn',
      label: '¿El pasajero puede subir y bajar de un auto normal por sí solo o con un poco de ayuda?',
      hint: 'Nuestros autos son sedanes estándar. Los pasajeros no pueden viajar sentados en una silla de ruedas.',
    },
    {
      id: 'threeDays',
      label: '¿Faltan al menos 3 días para la cita?',
      hint: 'Los viajes regulares deben coordinarse con MAS con al menos tres días de anticipación.',
    },
  ],
})

const YES_NO = t({ en: { yes: 'Yes', no: 'No' }, es: { yes: 'Sí', no: 'No' } })

const mas = (
  <a href={PHONES.mas.href} className="tabular font-bold underline">
    {PHONES.mas.display}
  </a>
)
const office = (
  <a href={PHONES.main.href} className="tabular font-bold underline">
    {PHONES.main.display}
  </a>
)

/** Its own home-page section, just before Contact us. */
export function RideCheckSection() {
  return (
    <section id="ride-check" aria-label={t({ en: 'Is Fast Track right for my ride?', es: '¿Fast Track es adecuado para mi viaje?' })} className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <RideCheck />
      </div>
    </section>
  )
}

export function RideCheck() {
  const [answers, setAnswers] = useState<Partial<Record<QuestionId, Answer>>>({})
  const baseId = useId()
  const answered = QUESTIONS.filter((q) => answers[q.id]).length
  // A non-medical trip is already ruled out, so show that answer right away.
  const complete = answered === QUESTIONS.length || answers.medical === 'no'
  const allYes = complete && QUESTIONS.every((q) => answers[q.id] === 'yes')

  return (
    <div className="rounded-3xl bg-white p-6 text-ink shadow-lift sm:p-9">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-[clamp(1.6rem,3vw,2.1rem)] font-bold leading-tight text-navy-900">
            {t({ en: 'Is Fast Track right for my ride?', es: '¿Fast Track es adecuado para mi viaje?' })}
          </h2>
          <p className="mt-2 text-ink-soft">
            {t({
              en: 'Three quick questions. Your next step appears below as you answer.',
              es: 'Tres preguntas rápidas. Su próximo paso aparecerá abajo a medida que responda.',
            })}
          </p>
          <p className="mt-3 text-body font-bold text-navy-900">
            {t({ en: 'For a medical emergency, call', es: 'En una emergencia médica, llame al' })}{' '}
            <a href="tel:911" className="text-alert underline">
              911
            </a>{' '}
            {t({ en: 'now. We are not an ambulance.', es: 'ahora. No somos una ambulancia.' })}
          </p>
        </div>
        <p className="tabular text-small font-bold text-ink-faint" aria-hidden="true">
          {answered} {t({ en: 'of', es: 'de' })} {QUESTIONS.length} {t({ en: 'answered', es: 'respondidas' })}
        </p>
      </div>

      <div className="mt-7 divide-y divide-rule border-y border-rule">
        {QUESTIONS.map((q, i) => {
          const value = answers[q.id]
          return (
            <fieldset
              key={q.id}
              className="grid gap-4 py-5 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8"
            >
              <legend className="sr-only">{q.label}</legend>
              <div aria-hidden="true">
                <p className="font-display text-title-sm font-semibold text-navy-900">
                  <span className="tabular mr-2 text-route-600">{i + 1}.</span>
                  {q.label}
                </p>
                <p className="mt-1 text-small text-ink-soft">{q.hint}</p>
              </div>
              <div className="flex gap-2">
                {(['yes', 'no'] as const).map((opt) => {
                  const id = `${baseId}-${q.id}-${opt}`
                  const checked = value === opt
                  return (
                    <label
                      key={opt}
                      htmlFor={id}
                      className={`relative flex min-h-12 min-w-20 flex-1 cursor-pointer items-center justify-center rounded-xl border px-5 font-bold transition-colors duration-150 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-route-500 sm:flex-none ${
                        checked
                          ? opt === 'yes'
                            ? 'border-route-600 bg-route-600 text-white'
                            : 'border-navy-900 bg-navy-900 text-white'
                          : 'border-rule-strong bg-white text-navy-900 hover:border-route-500'
                      }`}
                    >
                      <input
                        id={id}
                        type="radio"
                        name={`${baseId}-${q.id}`}
                        value={opt}
                        checked={checked}
                        onChange={() => setAnswers((a) => ({ ...a, [q.id]: opt }))}
                        className="sr-only"
                        aria-describedby={`${baseId}-${q.id}-hint`}
                      />
                      {YES_NO[opt]}
                    </label>
                  )
                })}
                <span id={`${baseId}-${q.id}-hint`} className="sr-only">
                  {q.hint}
                </span>
              </div>
            </fieldset>
          )
        })}
      </div>

      <div aria-live="polite" className="mt-6">
        {complete && (
          <div className="grid gap-3">
            {allYes ? (
              <div className="flex gap-4 rounded-2xl bg-route-100/70 p-5 text-navy-900">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-route-700" />
                <div>
                  <p className="font-display text-lg font-semibold">
                    {t({ en: 'Fast Track may be a good fit for this ride.', es: 'Fast Track puede ser una buena opción para este viaje.' })}
                  </p>
                  {LANG === 'en' ? (
                    <ul className="mt-2 grid gap-2">
                      <li>
                        <strong>First, call us</strong> at {office} to check that we can take your ride on the date and
                        time you need.
                      </li>
                      <li>
                        <strong>Using Medicaid?</strong> Then call MAS at {mas} and ask for Fast Track Car Service as
                        your preferred provider (subject to MAS approval and availability).
                      </li>
                    </ul>
                  ) : (
                    <ul className="mt-2 grid gap-2">
                      <li>
                        <strong>Primero, llámenos</strong> al {office} para confirmar que podemos hacer su viaje en la
                        fecha y hora que necesita.
                      </li>
                      <li>
                        <strong>¿Tiene Medicaid?</strong> Luego llame a MAS al {mas} y pida a Fast Track Car Service
                        como su proveedor preferido (sujeto a la aprobación y disponibilidad de MAS).
                      </li>
                    </ul>
                  )}
                </div>
              </div>
            ) : (
              <>
                {answers.medical === 'no' && (
                  <Notice title={t({ en: 'We only provide rides to medical appointments.', es: 'Solo ofrecemos viajes a citas médicas.' })}>
                    {t({ en: 'Not sure if your trip counts? Call us at', es: '¿No está seguro si su viaje califica? Llámenos al' })} {office}.
                  </Notice>
                )}
                {answers.getIn === 'no' && (
                  <Notice title={t({ en: 'Our sedans aren’t wheelchair accessible.', es: 'Nuestros sedanes no son accesibles para sillas de ruedas.' })}>
                    {t({
                      en: 'Ask MAS for wheelchair-accessible transportation at',
                      es: 'Pida a MAS transporte accesible para sillas de ruedas al',
                    })}{' '}
                    {mas}.
                  </Notice>
                )}
                {answers.threeDays === 'no' && (
                  <Notice title={t({ en: 'Contact MAS and Fast Track as soon as possible.', es: 'Comuníquese con MAS y Fast Track lo antes posible.' })}>
                    {LANG === 'en' ? (
                      <>
                        Explain the urgency to MAS at {mas}, then call us at {office}. We will make every reasonable
                        effort to accommodate urgent requests, but cannot guarantee a last-minute ride.
                      </>
                    ) : (
                      <>
                        Explique la urgencia a MAS al {mas} y luego llámenos al {office}. Haremos todo lo
                        razonablemente posible para atender solicitudes urgentes, pero no podemos garantizar un viaje
                        de último momento.
                      </>
                    )}
                  </Notice>
                )}
              </>
            )}
            {answers.getIn === 'yes' && (
              <p className="text-small text-ink-soft">
                {t({
                  en: 'Bringing a folding wheelchair or walker? We may be able to carry one that fits securely in the trunk. Please confirm with us in advance.',
                  es: '¿Lleva una silla de ruedas plegable o un andador? Es posible que podamos llevarlo si cabe de forma segura en el maletero. Por favor, confírmelo con nosotros con anticipación.',
                })}
              </p>
            )}
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="inline-flex w-fit items-center gap-2 rounded-lg px-2 py-1 text-small font-bold text-route-700 hover:text-navy-900"
            >
              <RotateCcw aria-hidden="true" className="size-4" /> {t({ en: 'Start over', es: 'Empezar de nuevo' })}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function Notice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex gap-4 rounded-2xl bg-paper-deep p-5 text-navy-900">
      <AlertTriangle aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-route-700" />
      <div>
        <p className="font-display text-lg font-semibold">{title}</p>
        <p className="mt-1">{children}</p>
      </div>
    </div>
  )
}
