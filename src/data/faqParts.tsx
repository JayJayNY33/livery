import { PhoneLink } from '../components/PhoneLink'
import { t } from '../lib/i18n'
import { EMERGENCY, OWNER_LABEL, OWNER_PHONE, PHONES } from './site'

/** Contact lines repeated inside several FAQ answers, labelled in the page's language. */

export const Main = () => (
  <>
    <strong>{PHONES.main.label}:</strong> <PhoneLink phone="main" />
  </>
)
export const Secondary = ({ long = false }: { long?: boolean }) => (
  <>
    <strong>{long ? `${PHONES.secondary.label}:` : t({ en: 'Secondary:', es: 'Secundario:' })}</strong>{' '}
    <PhoneLink phone="secondary" />
  </>
)
const Owner = () =>
  OWNER_PHONE && (
    <>
      <strong>{OWNER_LABEL}:</strong> <a href={OWNER_PHONE.href}>{OWNER_PHONE.display}</a>
    </>
  )
const Emergency = () => (
  <>
    <strong>{t({ en: 'Medical emergency:', es: 'Emergencia médica:' })}</strong>{' '}
    <a href={EMERGENCY.href}>
      {t({ en: 'Call', es: 'Llame al' })} {EMERGENCY.display}
    </a>
  </>
)
/** Owner line and 911, for contact blocks set one per line. */
export const UrgentLines = () => (
  <>
    {OWNER_PHONE && (
      <>
        <br />
        <Owner />
      </>
    )}
    <br />
    <Emergency />
  </>
)
/** Owner line and 911, for contact blocks separated by pipes. */
export const UrgentInline = () => (
  <>
    {OWNER_PHONE && (
      <>
        {' '}
        | <Owner />
      </>
    )}{' '}
    | <Emergency />
  </>
)
