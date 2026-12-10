import { t } from './lib/i18n'
import { ExternalLink, MessageSquarePlus, MessageSquareQuote, Phone, Star } from 'lucide-react'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { MobileCallBar } from './components/MobileCallBar'
import { ReviewForm } from './components/ReviewForm'
import { REVIEWS } from './data/reviews'
import type { Review } from './data/reviews'
import { GOOGLE_REVIEW_URL, PHONES } from './data/site'

const TX = t({
  en: {
    outOf: (r: number) => `${r} out of 5 stars`,
    title: 'What our clients say',
    intro: 'Rode with Fast Track? Your words help other patients and families choose a ride they can trust.',
    from: (n: number) => `from ${n} review${n > 1 ? 's' : ''}`,
    leave: 'Leave us a review',
    google: 'Review us on Google',
    listTitle: 'Client reviews',
    firstTitle: 'Be one of our first reviewers',
    firstBody: 'Reviews appear here after clients share them and agree to have them posted. If you’ve ridden with us, we would love to hear how it went.',
    since: 'Driving Long Island patients since 2017',
    question: 'Have a question before your first ride? Our office is happy to help.',
    call: 'Call',
    writeLabel: 'Write a review',
    thanks: 'Thank you for riding with us',
    thanksBody: 'Good or bad, every review helps us take better care of the next client. Prefer to talk? Call our office.',
  },
  es: {
    outOf: (r: number) => `${r} de 5 estrellas`,
    title: 'Lo que dicen nuestros clientes',
    intro: '¿Viajó con Fast Track? Sus palabras ayudan a otros pacientes y familias a elegir un transporte de confianza.',
    from: (n: number) => `de ${n} reseña${n > 1 ? 's' : ''}`,
    leave: 'Déjenos una reseña',
    google: 'Déjenos una reseña en Google',
    listTitle: 'Reseñas de clientes',
    firstTitle: 'Sea uno de nuestros primeros en opinar',
    firstBody: 'Las reseñas aparecen aquí después de que los clientes las comparten y aceptan que se publiquen. Si ha viajado con nosotros, nos encantaría saber cómo le fue.',
    since: 'Llevando a pacientes de Long Island desde 2017',
    question: '¿Tiene alguna pregunta antes de su primer viaje? Nuestra oficina con gusto le ayuda.',
    call: 'Llamar al',
    writeLabel: 'Escribir una reseña',
    thanks: 'Gracias por viajar con nosotros',
    thanksBody: 'Buena o mala, cada reseña nos ayuda a cuidar mejor al próximo cliente. ¿Prefiere hablar? Llame a nuestra oficina.',
  },
})

function Stars({ rating, size = 'size-5' }: { rating: number; size?: string }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={TX.outOf(rating)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          aria-hidden="true"
          className={`${size} ${n <= rating ? 'fill-sun-500 text-sun-500' : 'text-rule-strong'}`}
          strokeWidth={1.6}
        />
      ))}
    </span>
  )
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <li className="flex flex-col rounded-2xl border border-rule bg-white p-6 shadow-card">
      <Stars rating={review.rating} />
      <blockquote className="mt-4 flex-1 text-body leading-relaxed text-ink">“{review.text}”</blockquote>
      <p className="mt-5 font-bold text-navy-900">
        {review.name}
        {review.context && <span className="font-normal text-ink-soft"> · {review.context}</span>}
      </p>
      {review.date && <p className="text-small text-ink-faint">{review.date}</p>}
    </li>
  )
}

export default function ReviewsPage() {
  const average = REVIEWS.length ? REVIEWS.reduce((s, r) => s + r.rating, 0) / REVIEWS.length : 0

  return (
    <>
      <Header />
      <main id="main">
        <section aria-labelledby="reviews-title" className="on-navy relative overflow-hidden bg-navy-900 text-white">
          <div className="planner-rules-navy pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <h1 id="reviews-title" className="text-[clamp(2.4rem,5.5vw,4.25rem)] font-bold leading-[1.04] tracking-[-0.03em]">
              {TX.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-route-100/90 sm:text-xl">
              {TX.intro}
            </p>
            {REVIEWS.length > 0 && (
              <p className="mt-6 flex items-center gap-3 text-lg">
                <Stars rating={Math.round(average)} size="size-6" />
                <span className="tabular font-bold">{average.toFixed(1)}</span>
                <span className="text-route-100/80">{TX.from(REVIEWS.length)}</span>
              </p>
            )}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#write"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-route-600 px-6 py-4 text-lg font-bold text-white shadow-card transition-colors hover:bg-route-500"
              >
                <MessageSquarePlus aria-hidden="true" className="size-5" />
                {TX.leave}
              </a>
              {GOOGLE_REVIEW_URL && (
                <a
                  href={GOOGLE_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 px-6 py-4 text-lg font-bold text-white transition-colors hover:border-white/60 hover:bg-white/5"
                >
                  {TX.google} <ExternalLink aria-hidden="true" className="size-5" />
                </a>
              )}
            </div>
          </div>
        </section>

        <section aria-labelledby="list-title" className="relative bg-paper py-16 sm:py-20">
          <div className="planner-rules pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 id="list-title" className="text-[clamp(1.9rem,3.5vw,2.75rem)] font-bold leading-[1.08] text-navy-900">
              {TX.listTitle}
            </h2>
            {REVIEWS.length > 0 ? (
              <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {REVIEWS.map((r, i) => (
                  <ReviewCard key={i} review={r} />
                ))}
              </ul>
            ) : (
              <div className="mt-10 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
                <div className="flex gap-4 rounded-2xl border border-rule bg-white p-6 shadow-card">
                  <MessageSquareQuote aria-hidden="true" className="mt-0.5 size-7 shrink-0 text-route-600" />
                  <div>
                    <p className="font-display text-xl font-semibold text-navy-900">{TX.firstTitle}</p>
                    <p className="mt-1.5 text-ink-soft">{TX.firstBody}</p>
                  </div>
                </div>
                <div className="rounded-2xl bg-navy-900 p-6 text-white">
                  <p className="font-display text-xl font-semibold">{TX.since}</p>
                  <p className="mt-1.5 text-route-100/90">{TX.question}</p>
                  <a
                    href={PHONES.main.href}
                    className="mt-4 inline-flex min-h-11 items-center gap-2.5 rounded-xl bg-route-600 px-5 py-3 font-bold text-white hover:bg-route-500"
                  >
                    <Phone aria-hidden="true" className="size-5" />
                    {TX.call} <span className="tabular">{PHONES.main.display}</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </section>

        <section id="write" aria-label={TX.writeLabel} className="on-navy relative bg-navy-900 py-16 sm:py-20">
          <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
            <div className="min-w-0 text-white">
              <p className="font-display text-[clamp(1.9rem,3.5vw,2.75rem)] font-bold leading-[1.08]">
                {TX.thanks}
              </p>
              <p className="mt-5 max-w-md text-lg text-route-100/85">
                {TX.thanksBody}
              </p>
              <a
                href={PHONES.main.href}
                className="mt-6 inline-flex min-h-11 items-center gap-3 font-display text-2xl font-semibold text-white underline decoration-route-300/60 underline-offset-4"
              >
                <Phone aria-hidden="true" className="size-6" />
                <span className="tabular">{PHONES.main.display}</span>
              </a>
            </div>
            <div className="min-w-0">
              <ReviewForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileCallBar />
    </>
  )
}
