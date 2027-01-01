const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^[+\d][\d\s()-]{6,}$/

export const EMPTY_REQUEST = { name: '', email: '', phone: '', topic: '', message: '', consent: false }

/** Field → message for every invalid field (empty object when valid). */
export function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your full name.'
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid e-mail address.'
  if (values.phone.trim() && !PHONE_RE.test(values.phone.trim()))
    errors.phone = 'Please enter a valid phone number, or leave it blank.'
  if (!values.topic) errors.topic = 'Please choose an area of law.'
  if (values.message.trim().length < 20)
    errors.message = 'Please describe your matter in a few sentences (at least 20 characters).'
  if (!values.consent) errors.consent = 'Please confirm you have read the disclaimer.'
  return errors
}

/** A mailto: link that opens the visitor's e-mail app with the request filled in. */
export function mailtoHref(to, values) {
  const lines = [`Name: ${values.name.trim()}`, `E-mail: ${values.email.trim()}`]
  if (values.phone.trim()) lines.push(`Phone: ${values.phone.trim()}`)
  lines.push(`Area of law: ${values.topic}`, '', values.message.trim())
  const subject = `Consultation request — ${values.topic}`
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
}
