import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { EMPTY_REQUEST, mailtoHref, validate } from '../../src/lib/contactForm.js'

const valid = {
  name: 'Asha Rao',
  email: 'asha@example.com',
  phone: '+91 98765 43210',
  topic: 'Corporate Litigation',
  message: 'We need advice on a shareholder dispute in our company.',
  consent: true,
}

describe('validate', () => {
  it('accepts a complete request', () => {
    assert.deepEqual(validate(valid), {})
  })

  it('reports every missing field on an empty request', () => {
    assert.deepEqual(Object.keys(validate(EMPTY_REQUEST)).sort(), ['consent', 'email', 'message', 'name', 'topic'])
  })

  it('treats the phone number as optional', () => {
    assert.deepEqual(validate({ ...valid, phone: '  ' }), {})
  })

  it('rejects a malformed phone number', () => {
    assert.ok(validate({ ...valid, phone: 'call me' }).phone)
  })

  for (const email of ['asha', 'asha@', 'asha@example', 'a sha@example.com']) {
    it(`rejects the e-mail address "${email}"`, () => {
      assert.ok(validate({ ...valid, email }).email)
    })
  }

  it('ignores surrounding whitespace', () => {
    assert.deepEqual(validate({ ...valid, name: '  Asha Rao  ', email: ' asha@example.com ' }), {})
  })

  it('requires a message of at least 20 characters', () => {
    assert.ok(validate({ ...valid, message: 'Too short.' }).message)
    assert.equal(validate({ ...valid, message: 'x'.repeat(20) }).message, undefined)
  })

  it('requires consent to the disclaimer', () => {
    assert.ok(validate({ ...valid, consent: false }).consent)
  })
})

describe('mailtoHref', () => {
  it('addresses the firm and encodes the subject and body', () => {
    const href = mailtoHref('contact@example.com', valid)
    const url = new URL(href)
    assert.equal(url.protocol, 'mailto:')
    assert.equal(url.pathname, 'contact@example.com')
    assert.equal(url.searchParams.get('subject'), 'Consultation request — Corporate Litigation')
    const body = url.searchParams.get('body')
    assert.match(
      body,
      /^Name: Asha Rao\nE-mail: asha@example.com\nPhone: \+91 98765 43210\nArea of law: Corporate Litigation\n\n/,
    )
    assert.ok(body.endsWith(valid.message))
  })

  it('leaves out an empty phone number', () => {
    const body = new URL(mailtoHref('contact@example.com', { ...valid, phone: '' })).searchParams.get('body')
    assert.doesNotMatch(body, /Phone:/)
  })

  it('cannot inject extra headers through user input', () => {
    const href = mailtoHref('contact@example.com', {
      ...valid,
      name: 'x&cc=evil@example.com',
      message: 'a'.repeat(20) + '&bcc=x',
    })
    const url = new URL(href)
    assert.equal(url.searchParams.get('cc'), null)
    assert.equal(url.searchParams.get('bcc'), null)
  })
})
