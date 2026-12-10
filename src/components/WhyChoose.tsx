import { t } from '../lib/i18n'
import { CalendarCheck2, MessagesSquare, ShieldCheck, Clock3 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const REASONS: { title: string; body: string; icon: LucideIcon }[] = t({
  en: [
    {
      title: 'Dependable transportation',
      body: 'Rides planned ahead with our dispatch team, to your appointment and home again.',
      icon: Clock3,
    },
    {
      title: 'Patient dignity and respect',
      body: 'Every passenger is treated with dignity, respect, patience, and professionalism.',
      icon: ShieldCheck,
    },
    {
      title: 'Help with recurring rides',
      body: 'Guidance setting up and confirming standing orders through MAS for ongoing treatment.',
      icon: CalendarCheck2,
    },
    {
      title: 'Communication with caregivers',
      body: 'We keep patients, families, and caregivers in the loop on pickups, changes, and return rides.',
      icon: MessagesSquare,
    },
  ],
  es: [
    {
      title: 'Transporte confiable',
      body: 'Viajes planificados con anticipación por nuestro equipo de despacho, a su cita y de regreso a casa.',
      icon: Clock3,
    },
    {
      title: 'Dignidad y respeto al paciente',
      body: 'Tratamos a cada pasajero con dignidad, respeto, paciencia y profesionalismo.',
      icon: ShieldCheck,
    },
    {
      title: 'Ayuda con viajes recurrentes',
      body: 'Le orientamos para establecer y confirmar órdenes permanentes con MAS para tratamientos continuos.',
      icon: CalendarCheck2,
    },
    {
      title: 'Comunicación con cuidadores',
      body: 'Mantenemos informados a pacientes, familiares y cuidadores sobre recogidas, cambios y viajes de regreso.',
      icon: MessagesSquare,
    },
  ],
})

const ABOUT = t({
  en: [
    'Since December 16, 2017, Fast Track Medical & Livery Transportation has been driving Long Island patients to the care they need: doctor and specialist visits, hospital and outpatient care, dialysis, physical therapy, and rehabilitation.',
    'We know how much depends on getting you to your appointment. A missed ride can mean a missed treatment, so we plan every trip with care and do everything we can to get you there safely, comfortably, and on time, and to get you home again without an unnecessary wait.',
    'Every patient matters to us. We treat each person with patience, dignity, and respect, and we work closely with families, caregivers, and healthcare coordinators, because for us this work is about people, not just destinations.',
  ],
  es: [
    'Desde el 16 de diciembre de 2017, Fast Track Medical & Livery Transportation lleva a pacientes de Long Island a la atención que necesitan: visitas al médico y al especialista, atención hospitalaria y ambulatoria, diálisis, terapia física y rehabilitación.',
    'Sabemos lo importante que es llegar a su cita. Perder un viaje puede significar perder un tratamiento, por eso planificamos cada viaje con cuidado y hacemos todo lo posible para que llegue de forma segura, cómoda y a tiempo, y para llevarle de regreso a casa sin esperas innecesarias.',
    'Cada paciente es importante para nosotros. Tratamos a cada persona con paciencia, dignidad y respeto, y trabajamos de cerca con familiares, cuidadores y coordinadores de salud, porque para nosotros este trabajo se trata de personas, no solo de destinos.',
  ],
})

export function WhyChoose() {
  return (
    <section id="about" aria-labelledby="why-title" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h2 id="why-title" className="text-[clamp(2.1rem,4vw,3.25rem)] font-bold leading-[1.05] text-navy-900">
              {t({ en: 'Why choose Fast Track?', es: '¿Por qué elegir Fast Track?' })}
            </h2>
            <div className="mt-7 grid max-w-[38rem] gap-5 text-lg text-ink-soft">
              {ABOUT.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <blockquote className="relative rounded-2xl bg-navy-900 lg:mt-24 px-7 py-8 text-white sm:px-9">
            <p className="font-display text-[clamp(1.6rem,3vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.02em]">
              {t({
                en: 'At Fast Track, you are more than just another ride.',
                es: 'En Fast Track, usted es mucho más que otro viaje.',
              })}
            </p>
            <footer className="mt-4 text-small text-route-100/80">
              {t({
                en: 'After dialysis or a long appointment, we make every reasonable effort to get you home sooner.',
                es: 'Después de la diálisis o de una cita larga, hacemos todo lo razonablemente posible para llevarle a casa más pronto.',
              })}
            </footer>
          </blockquote>
        </div>

        <div className="mt-14">
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {REASONS.map(({ title, body, icon: Icon }) => (
              <li key={title} className="flex gap-4 border-t border-rule py-6">
                <Icon aria-hidden="true" className="mt-1 size-6 shrink-0 text-brand-red" strokeWidth={1.9} />
                <div>
                  <h3 className="text-title font-semibold text-navy-900">{title}</h3>
                  <p className="mt-1.5 text-ink-soft">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
