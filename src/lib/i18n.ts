/**
 * Each page is built in one language: the English pages live at /, /faq and /reviews,
 * the Spanish ones at /es/, /es/faq and /es/reviews. The page's <html lang> says which.
 */
export type Lang = 'en' | 'es'

export const LANG: Lang =
  typeof document !== 'undefined' && document.documentElement.lang.toLowerCase().startsWith('es') ? 'es' : 'en'

/** Pick the text for the page's language. */
export function t<T>(text: { en: T; es: T }): T {
  return text[LANG]
}

/** The current path without the /es prefix, ".html" or a trailing slash: '' for home, '/faq', '/reviews'. */
export function basePath() {
  if (typeof window === 'undefined') return ''
  return window.location.pathname
    .replace(/^\/es(?=\/|$)/, '')
    .replace(/\.html$/, '')
    .replace(/\/index$/, '')
    .replace(/\/$/, '')
}

/** A site path ('/faq', '/reviews#write', '/') in the page's own language. */
export function localPath(path: string, lang: Lang = LANG) {
  if (lang === 'en') return path
  // The Spanish home page is /es/, so '/' and '/#contact' become '/es/' and '/es/#contact'.
  return `/es${path}`
}

/** The same page in the other language, keeping any #section. */
export function otherLanguageHref() {
  const other: Lang = LANG === 'en' ? 'es' : 'en'
  const hash = typeof window === 'undefined' ? '' : window.location.hash
  return localPath(basePath() || '/', other) + hash
}
