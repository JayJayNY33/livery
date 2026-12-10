import { t } from '../lib/i18n'
import { Building2, CalendarSync, Droplet, FileCheck2, Info, Plus, Stethoscope, Activity } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type Service = {
  title: string
  body: string
  icon: LucideIcon
}

const SERVICES: Service[] = t({
  en: [
    {
      title: 'Medical Appointments',
      body: 'Transportation to primary care physicians, specialists, hospitals, and eligible outpatient appointments.',
      icon: Stethoscope,
    },
    {
      title: 'Dialysis Transportation',
      body: 'Dependable transportation for patients attending regularly scheduled dialysis treatments.',
      icon: Droplet,
    },
    {
      title: 'Physical Therapy & Rehabilitation',
      body: 'Transportation to eligible physical therapy and rehabilitation appointments.',
      icon: Activity,
    },
    {
      title: 'Recurring Medical Transportation',
      body: 'Assistance coordinating recurring transportation arrangements for ongoing treatments.',
      icon: CalendarSync,
    },
    {
      title: 'Medicaid Transportation',
      body: 'Transportation through eligible Medicaid arrangements coordinated with Medical Answering Services (MAS).',
      icon: FileCheck2,
    },
    {
      title: 'Healthcare Facility Transportation',
      body: 'Transportation solutions for medical offices, rehabilitation centers, nursing homes, and healthcare coordinators.',
      icon: Building2,
    },
  ],
  es: [
    {
      title: 'Citas médicas',
      body: 'Transporte a médicos de cabecera, especialistas, hospitales y citas ambulatorias elegibles.',
      icon: Stethoscope,
    },
    {
      title: 'Transporte a diálisis',
      body: 'Transporte confiable para pacientes que asisten a sus tratamientos de diálisis programados.',
      icon: Droplet,
    },
    {
      title: 'Terapia física y rehabilitación',
      body: 'Transporte a citas elegibles de terapia física y rehabilitación.',
      icon: Activity,
    },
    {
      title: 'Transporte médico recurrente',
      body: 'Ayuda para coordinar viajes recurrentes para tratamientos continuos.',
      icon: CalendarSync,
    },
    {
      title: 'Transporte de Medicaid',
      body: 'Transporte mediante arreglos elegibles de Medicaid, coordinados con Medical Answering Services (MAS).',
      icon: FileCheck2,
    },
    {
      title: 'Transporte para centros de salud',
      body: 'Soluciones de transporte para consultorios médicos, centros de rehabilitación, hogares de ancianos y coordinadores de salud.',
      icon: Building2,
    },
  ],
})

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-paper py-20 sm:py-24">
      <div className="planner-rules pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="services-title" className="text-[clamp(2.1rem,4vw,3.25rem)] font-bold leading-[1.05] text-navy-900">
          {t({ en: 'Our Services', es: 'Nuestros servicios' })}
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-ink-soft">
          {t({
            en: 'From a single specialist visit to dialysis three times a week, we get you there and back with the same care every trip.',
            es: 'Desde una sola visita al especialista hasta diálisis tres veces por semana, le llevamos y le traemos de regreso con el mismo cuidado en cada viaje.',
          })}
        </p>

        <div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(({ title, body, icon: Icon }) => (
              <li key={title} className="flex gap-4 rounded-2xl border border-rule bg-white p-6 shadow-card">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-red/8 text-brand-red">
                  <Icon aria-hidden="true" className="size-6" strokeWidth={1.9} />
                </span>
                <div>
                  <h3 className="text-title font-semibold text-navy-900">{title}</h3>
                  <p className="mt-1 text-ink-soft">{body}</p>
                </div>
              </li>
            ))}
            <li className="rounded-2xl border-2 border-dashed border-rule-strong bg-white/60 p-6 sm:col-span-2 lg:col-span-3">
              <div className="flex gap-4">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-red/8 text-brand-red">
                  <Plus aria-hidden="true" className="size-6" strokeWidth={2.2} />
                </span>
                <div>
                  <h3 className="text-title font-semibold text-navy-900">{t({ en: 'And more', es: 'Y más' })}</h3>
                  <p className="mt-1 text-ink-soft">
                    {t({
                      en: 'We offer more services than we can list here. Don’t see your trip? Give us a call and ask.',
                      es: 'Ofrecemos más servicios de los que podemos mencionar aquí. ¿No ve su viaje? Llámenos y pregunte.',
                    })}
                  </p>
                </div>
              </div>
            </li>
          </ul>

          <aside
            aria-label={t({ en: 'About Medicaid coverage', es: 'Sobre la cobertura de Medicaid' })}
            className="mt-6 flex gap-4 rounded-2xl border border-route-100 bg-route-100/60 p-5 text-body text-navy-900"
          >
            <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-route-700" />
            <p className="max-w-[52ch]">
              <strong>
                {t({
                  en: 'Not every trip is automatically covered by Medicaid.',
                  es: 'No todos los viajes están cubiertos automáticamente por Medicaid.',
                })}
              </strong>{' '}
              {t({ en: 'Eligibility and MAS approval apply.', es: 'Se aplican requisitos de elegibilidad y la aprobación de MAS.' })}{' '}
              <a href="#how-it-works" className="font-bold text-route-700 underline">
                {t({ en: 'See how Medicaid rides work', es: 'Vea cómo funcionan los viajes de Medicaid' })}
              </a>
              .
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
