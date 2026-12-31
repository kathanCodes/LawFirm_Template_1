import { useRef, useState } from 'react'
import { CONTACT_FORM, FIRM, OFFICES } from '../content'
import useReveal from '../hooks/useReveal'
import { EMPTY_REQUEST, mailtoHref, validate } from '../lib/contactForm'

export default function Contact() {
  const sectionRef = useRef(null)
  const formRef = useRef(null)
  const [values, setValues] = useState(EMPTY_REQUEST)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle', message: '' })
  useReveal(sectionRef)

  const update = (field) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value
    setValues((v) => ({ ...v, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus()
      setStatus({ state: 'error', message: 'Please correct the highlighted fields.' })
      return
    }

    if (!CONTACT_FORM.endpoint) {
      window.location.href = mailtoHref(FIRM.email, values)
      setStatus({
        state: 'success',
        message: `Your e-mail app should now open with your request to ${FIRM.email}. If it does not, write to us directly.`,
      })
      return
    }

    setStatus({ state: 'sending', message: 'Sending your request…' })
    try {
      const res = await fetch(CONTACT_FORM.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setValues(EMPTY_REQUEST)
      setStatus({ state: 'success', message: 'Thank you. A member of our team will respond within two working days.' })
    } catch {
      setStatus({
        state: 'error',
        message: `Your request could not be sent. Please try again or e-mail ${FIRM.email}.`,
      })
    }
  }

  const field = (name) => ({
    id: `contact-${name}`,
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
  })
  const errorText = (name) =>
    errors[name] ? (
      <p className="contact__error" id={`contact-${name}-error`}>
        {errors[name]}
      </p>
    ) : null

  return (
    <section className="contact" id="contact" ref={sectionRef} aria-labelledby="contact-title">
      <div className="contact__intro reveal">
        <p className="contact__label">Consultation</p>
        <h2 className="contact__title" id="contact-title">
          Speak With a Partner
        </h2>
        <p className="contact__lede">
          Tell us briefly about your matter. Please do not send confidential documents until a formal engagement has
          been agreed.
        </p>
        <ul className="contact__offices">
          {OFFICES.map((o) => (
            <li key={o.city}>
              <strong>{o.city}</strong> <span>{o.note}</span>
            </li>
          ))}
        </ul>
        <p className="contact__direct">
          <a href={`mailto:${FIRM.email}`}>{FIRM.email}</a>
          <br />
          <a href={`tel:${FIRM.phoneHref}`}>{FIRM.phone}</a>
        </p>
      </div>

      <form className="contact__form reveal" ref={formRef} onSubmit={onSubmit} noValidate>
        <div className="contact__row">
          <div className="contact__field">
            <label htmlFor="contact-name">Full name</label>
            <input
              type="text"
              autoComplete="name"
              required
              value={values.name}
              onChange={update('name')}
              {...field('name')}
            />
            {errorText('name')}
          </div>
          <div className="contact__field">
            <label htmlFor="contact-email">E-mail</label>
            <input
              type="email"
              autoComplete="email"
              required
              value={values.email}
              onChange={update('email')}
              {...field('email')}
            />
            {errorText('email')}
          </div>
        </div>
        <div className="contact__row">
          <div className="contact__field">
            <label htmlFor="contact-phone">
              Phone <span className="contact__optional">(optional)</span>
            </label>
            <input type="tel" autoComplete="tel" value={values.phone} onChange={update('phone')} {...field('phone')} />
            {errorText('phone')}
          </div>
          <div className="contact__field">
            <label htmlFor="contact-topic">Area of law</label>
            <select required value={values.topic} onChange={update('topic')} {...field('topic')}>
              <option value="">Select…</option>
              {CONTACT_FORM.topics.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            {errorText('topic')}
          </div>
        </div>
        <div className="contact__field">
          <label htmlFor="contact-message">Your matter</label>
          <textarea rows="5" required value={values.message} onChange={update('message')} {...field('message')} />
          {errorText('message')}
        </div>
        <div className="contact__field contact__field--check">
          <input type="checkbox" checked={values.consent} onChange={update('consent')} {...field('consent')} />
          <label htmlFor="contact-consent">
            I understand that submitting this form does not create a lawyer–client relationship.
          </label>
          {errorText('consent')}
        </div>
        <button className="contact__submit" type="submit" disabled={status.state === 'sending'}>
          {status.state === 'sending' ? 'Sending…' : 'Request Consultation'}
        </button>
        <p className={`contact__status contact__status--${status.state}`} role="status" aria-live="polite">
          {status.message}
        </p>
      </form>
    </section>
  )
}
