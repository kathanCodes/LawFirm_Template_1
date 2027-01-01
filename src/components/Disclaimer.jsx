import { useCallback, useState } from 'react'
import { DISCLAIMER } from '../content'
import useDialog from '../hooks/useDialog'

function alreadyAccepted() {
  try {
    return localStorage.getItem(DISCLAIMER.storageKey) === '1'
  } catch {
    return false
  }
}

/**
 * Bar Council of India disclaimer shown once per browser before the visitor reads
 * the site (BCI Rule 36 forbids advocates from advertising or soliciting work).
 */
export default function Disclaimer() {
  const [open, setOpen] = useState(() => DISCLAIMER.enabled && !alreadyAccepted())
  const accept = useCallback(() => {
    try {
      localStorage.setItem(DISCLAIMER.storageKey, '1')
    } catch {
      /* storage unavailable: the notice will show again next visit */
    }
    setOpen(false)
  }, [])
  // No onClose: the notice must be acknowledged, so Escape does not dismiss it.
  const ref = useDialog(open)

  if (!open) return null
  return (
    <div className="disclaimer" role="presentation">
      <div
        className="disclaimer__panel"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="disclaimer-title"
        aria-describedby="disclaimer-body"
        ref={ref}
      >
        <h2 className="disclaimer__title" id="disclaimer-title">
          {DISCLAIMER.title}
        </h2>
        <div id="disclaimer-body">
          {DISCLAIMER.paragraphs.map((text) => (
            <p key={text.slice(0, 24)}>{text}</p>
          ))}
          <p className="disclaimer__note">{DISCLAIMER.templateNote}</p>
        </div>
        <button type="button" className="disclaimer__accept" onClick={accept} data-autofocus>
          I agree
        </button>
      </div>
    </div>
  )
}
