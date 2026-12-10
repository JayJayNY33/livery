import { basePath, localPath, t } from '../lib/i18n'

export type Phone = {
  label: string
  display: string
  href: string
}

export const BUSINESS_NAME = 'Fast Track Medical & Livery Transportation'
export const TAGLINE = t({
  en: 'Your Health. Your Appointments. Our Commitment to Getting You There.',
  es: 'Su salud. Sus citas. Nuestro compromiso de llevarle a tiempo.',
})

export const PHONES = {
  main: { label: t({ en: 'Main Office', es: 'Oficina principal' }), display: '631-406-9922', href: 'tel:+16314069922' },
  secondary: { label: t({ en: 'Secondary Number', es: 'Número secundario' }), display: '631-750-3666', href: 'tel:+16317503666' },
  mas: { label: t({ en: 'MAS Scheduling', es: 'Citas con MAS' }), display: '1-844-666-6270', href: 'tel:+18446666270' },
} satisfies Record<string, Phone>

/**
 * The owner's direct line for urgent ride issues. Set `display` and `href` once the
 * number is confirmed; while it is null the line is simply not shown anywhere.
 * Example: { label: OWNER_LABEL, display: '631-555-0123', href: 'tel:+16315550123' }
 */
export const OWNER_PHONE: Phone | null = null
export const OWNER_LABEL = t({
  en: 'Urgent ride issues (owner’s direct line)',
  es: 'Problemas urgentes con un viaje (línea directa del dueño)',
})

export const EMERGENCY = { display: '911', href: 'tel:911' }

/** Google "write a review" link for the business profile. Null until the profile is set up. */
export const GOOGLE_REVIEW_URL: string | null = null

export const EMAIL = 'fasttrackcarservice2020@gmail.com'
export const EMAIL_HREF = `mailto:${EMAIL}`

/** `id` is language-neutral (used for the active-link highlight); `href` is this language's link. */
export const NAV_LINKS = [
  { id: '#home', label: t({ en: 'Home', es: 'Inicio' }) },
  { id: '/reviews', label: t({ en: 'Reviews', es: 'Reseñas' }) },
  { id: '#services', label: t({ en: 'Our Services', es: 'Servicios' }) },
  { id: '#how-it-works', label: t({ en: 'How It Works', es: 'Cómo funciona' }) },
  { id: '#about', label: t({ en: 'About Us', es: 'Nosotros' }) },
  { id: '/faq', label: t({ en: 'FAQ', es: 'Preguntas' }) },
  { id: '#contact', label: t({ en: 'Contact', es: 'Contacto' }) },
].map((l) => ({ ...l, href: l.id.startsWith('/') ? localPath(l.id) : l.id }))

/** Section links ("#services") point back to this language's home page when used on another page. */
export function sectionHref(href: string) {
  const onHome = basePath() === ''
  return href.startsWith('#') && !onHome ? `${localPath('/')}${href}` : href
}
