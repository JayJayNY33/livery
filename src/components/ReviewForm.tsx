import { t } from '../lib/i18n'
import { useId, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { AlertCircle, Mail, Star } from 'lucide-react'
import { EMAIL } from '../data/site'

const RATING_WORDS = t({
  en: ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'],
  es: ['', 'Malo', 'Regular', 'Bueno', 'Muy bueno', 'Excelente'],
})

const TX = t({
  en: {
    errName: 'Please enter your first name or initials.',
    errRating: 'Please choose a star rating.',
    errText: 'Please write a few words about your ride.',
    rating: (n: number) => `Rating: ${n} out of 5 (${RATING_WORDS[n]})`,
    nameToShow: 'Name to show',
    consentYes: 'I agree that Fast Track may post this review and my name as written above on its website.',
    consentNo: 'Please do not post this review on the website.',
    subject: 'My review of Fast Track',
    title: 'Leave us a review',
    intro: 'Tell us about your ride. When you press send, your email app opens with your review filled in, addressed to our office.',
    yourRating: 'Your rating',
    star: (n: number) => `${n} star${n > 1 ? 's' : ''}`,
    nameLabel: 'First name or initials',
    reviewLabel: 'Your review',
    consent: 'Fast Track may post my review and the name above on this website.',
    send: 'Send my review',
    opening: 'Your email app should be opening now.',
    pressSend: 'Press send there to deliver your review. If nothing opened,',
    tryAgain: 'try again',
    orEmail: 'or email us at',
  },
  es: {
    errName: 'Por favor, escriba su nombre o sus iniciales.',
    errRating: 'Por favor, elija una calificación de estrellas.',
    errText: 'Por favor, escriba unas palabras sobre su viaje.',
    rating: (n: number) => `Calificación: ${n} de 5 (${RATING_WORDS[n]})`,
    nameToShow: 'Nombre a mostrar',
    consentYes: 'Acepto que Fast Track publique esta reseña y mi nombre, tal como aparece arriba, en su sitio web.',
    consentNo: 'Por favor, no publiquen esta reseña en el sitio web.',
    subject: 'Mi reseña de Fast Track',
    title: 'Déjenos una reseña',
    intro: 'Cuéntenos sobre su viaje. Al presionar enviar, se abrirá su aplicación de correo con su reseña ya escrita y dirigida a nuestra oficina.',
    yourRating: 'Su calificación',
    star: (n: number) => `${n} estrella${n > 1 ? 's' : ''}`,
    nameLabel: 'Nombre o iniciales',
    reviewLabel: 'Su reseña',
    consent: 'Fast Track puede publicar mi reseña y el nombre de arriba en este sitio web.',
    send: 'Enviar mi reseña',
    opening: 'Su aplicación de correo debería estar abriéndose.',
    pressSend: 'Presione enviar allí para mandar su reseña. Si no se abrió nada,',
    tryAgain: 'intente de nuevo',
    orEmail: 'o escríbanos a',
  },
})

/**
 * Collects a review and hands it to the visitor's email app, addressed to the office.
 * Nothing is sent from the page itself, and the copy says so.
 */
export function ReviewForm() {
  const [name, setName] = useState('')
  const [rating, setRating] = useState(0)
  const [text, setText] = useState('')
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [mailto, setMailto] = useState<string | null>(null)
  const statusRef = useRef<HTMLDivElement>(null)
  const id = useId()

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const found: Record<string, string> = {}
    if (!name.trim()) found.name = TX.errName
    if (!rating) found.rating = TX.errRating
    if (text.trim().length < 10) found.text = TX.errText
    setErrors(found)
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0]
      document.getElementById(`${id}-${first}`)?.focus()
      return
    }
    const body = [
      TX.rating(rating),
      '',
      text.trim(),
      '',
      `${TX.nameToShow}: ${name.trim()}`,
      consent ? TX.consentYes : TX.consentNo,
    ].join('\n')
    const href = `mailto:${EMAIL}?subject=${encodeURIComponent(TX.subject)}&body=${encodeURIComponent(body)}`
    setMailto(href)
    window.location.href = href
    requestAnimationFrame(() => statusRef.current?.focus())
  }

  const field =
    'w-full rounded-xl border bg-paper px-4 py-3 text-body text-ink transition-colors focus:bg-white focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-route-500'

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-3xl bg-white p-6 text-ink shadow-lift sm:p-8" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="text-2xl font-bold text-navy-900">
        {TX.title}
      </h2>
      <p className="mt-1.5 text-body text-ink-soft">
        {TX.intro}
      </p>

      <fieldset className="mt-6">
        <legend className="mb-2 font-bold text-navy-900">
          {TX.yourRating}<span aria-hidden="true" className="ml-0.5 text-route-600">*</span>
        </legend>
        <div className="flex flex-wrap items-center gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="cursor-pointer rounded-lg p-1 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-route-500">
              <input
                id={n === 1 ? `${id}-rating` : undefined}
                type="radio"
                name={`${id}-stars`}
                value={n}
                checked={rating === n}
                onChange={() => setRating(n)}
                className="sr-only"
              />
              <Star
                aria-hidden="true"
                className={`size-10 transition-colors ${n <= rating ? 'fill-sun-500 text-sun-500' : 'text-rule-strong'}`}
                strokeWidth={1.6}
              />
              <span className="sr-only">
                {TX.star(n)}, {RATING_WORDS[n]}
              </span>
            </label>
          ))}
          <span className="ml-2 text-body font-bold text-navy-900" aria-hidden="true">
            {RATING_WORDS[rating]}
          </span>
        </div>
        {errors.rating && <ErrorText id={`${id}-rating-error`}>{errors.rating}</ErrorText>}
      </fieldset>

      <div className="mt-5">
        <label htmlFor={`${id}-name`} className="mb-1.5 block font-bold text-navy-900">
          {TX.nameLabel}<span aria-hidden="true" className="ml-0.5 text-route-600">*</span>
        </label>
        <input
          id={`${id}-name`}
          value={name}
          autoComplete="given-name"
          onChange={(e) => setName(e.target.value)}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? `${id}-name-error` : undefined}
          className={`${field} ${errors.name ? 'border-alert' : 'border-rule-strong'}`}
        />
        {errors.name && <ErrorText id={`${id}-name-error`}>{errors.name}</ErrorText>}
      </div>

      <div className="mt-5">
        <label htmlFor={`${id}-text`} className="mb-1.5 block font-bold text-navy-900">
          {TX.reviewLabel}<span aria-hidden="true" className="ml-0.5 text-route-600">*</span>
        </label>
        <textarea
          id={`${id}-text`}
          rows={5}
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-invalid={!!errors.text}
          aria-describedby={errors.text ? `${id}-text-error` : undefined}
          className={`${field} min-h-32 resize-y ${errors.text ? 'border-alert' : 'border-rule-strong'}`}
        />
        {errors.text && <ErrorText id={`${id}-text-error`}>{errors.text}</ErrorText>}
      </div>

      <label className="mt-5 flex cursor-pointer items-start gap-3 text-body text-ink-soft">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 size-5 shrink-0 accent-route-600"
        />
        {TX.consent}
      </label>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-route-600 px-6 py-4 text-lg font-bold text-white transition-colors hover:bg-route-700 sm:w-auto"
      >
        <Mail aria-hidden="true" className="size-5" /> {TX.send}
      </button>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {mailto && (
          <p className="mt-5 rounded-2xl bg-paper-deep p-5 text-navy-900">
            <strong>{TX.opening}</strong> {TX.pressSend}{' '}
            <a href={mailto} className="font-bold text-route-700 underline">
              {TX.tryAgain}
            </a>{' '}
            {TX.orEmail}{' '}
            <a href={`mailto:${EMAIL}`} className="break-all font-bold text-route-700 underline">
              {EMAIL}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  )
}

function ErrorText({ id, children }: { id: string; children: string }) {
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-small font-bold text-alert">
      <AlertCircle aria-hidden="true" className="size-4 shrink-0" />
      {children}
    </p>
  )
}
