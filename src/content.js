/**
 * All of the site's copy and contact details live here, so the template can be
 * re-branded without touching components.
 *
 * The firm, its people and its contact details are FICTIONAL sample content.
 */

export const FIRM = {
  name: 'Sharma, Verma & Associates',
  monogram: 'SV&A',
  tagline: 'Rooted in Law. Driven by Strategy.',
  summary:
    'A full-service law firm with over four decades of experience in high-stakes litigation, corporate advisory and constitutional advocacy.',
  motto: 'Veritas et Aequitas',
  email: 'contact@example.com',
  phone: '+91 11 0000 0000',
  phoneHref: '+911100000000',
  enrolment: 'Advocates & Solicitors enrolled with the Bar Council of India',
}

/**
 * Indian law firms show a Bar Council of India disclaimer before any content,
 * because BCI Rule 36 prohibits advocates from advertising or soliciting work.
 * Set `enabled` to false for jurisdictions where it does not apply.
 */
export const DISCLAIMER = {
  enabled: true,
  storageKey: 'sva-disclaimer-accepted',
  title: 'Disclaimer',
  paragraphs: [
    'The Bar Council of India does not permit advertisement or solicitation by advocates in any form or manner. By accessing this website you acknowledge that you are seeking information about the firm of your own accord, and that there has been no advertisement, solicitation, invitation or inducement of any sort by the firm or its members.',
    'The content of this website is for general information only. It is not legal advice and does not create a lawyer–client relationship. The firm is not liable for any action taken on the basis of this content.',
  ],
  templateNote: 'This is a website template. The firm and all people shown are fictional.',
}

/** Primary navigation. `menu: true` opens the practice-areas overlay instead of scrolling. */
export const NAV = [
  { label: 'Practice Areas', menu: true },
  { label: 'Our Firm', href: '#heritage' },
  { label: 'Leadership', href: '#team' },
  { label: 'Contact', href: '#contact' },
]

export const MENU_CATEGORIES = [
  {
    title: 'Litigation',
    links: ['Corporate Disputes', 'Constitutional Matters', 'Arbitration & Mediation', 'Criminal Defence'],
  },
  {
    title: 'Advisory',
    links: ['Mergers & Acquisitions', 'Regulatory Compliance', 'Tax Strategy', 'Real Estate'],
  },
  {
    title: 'Firm',
    links: [
      { label: 'Our Heritage', href: '#heritage' },
      { label: 'Leadership Team', href: '#team' },
      { label: 'Book a Consultation', href: '#contact' },
    ],
  },
]

/** Forums the firm appears before — factual information rather than endorsements. */
export const FORUMS = [
  'Supreme Court of India',
  'High Courts',
  'NCLT & NCLAT',
  'Arbitral Tribunals',
  'Consumer Commissions',
  'Tax Tribunals',
]

export const PRACTICES = [
  {
    title: 'Corporate Litigation',
    desc: 'Strategic representation in high-stakes commercial disputes, shareholder actions and regulatory enforcement across Indian courts.',
    image: '/images/practice_pen_nib.webp',
  },
  {
    title: 'Constitutional Law',
    desc: 'Defending fundamental rights and shaping constitutional jurisprudence before the Supreme Court and High Courts of India.',
    image: '/images/practice_courthouse.webp',
  },
  {
    title: 'Intellectual Property',
    desc: 'Comprehensive IP strategy, from patent prosecution to trade-secret litigation, protecting innovation across borders.',
    image: '/images/practice_legal_paper.webp',
  },
  {
    title: 'White Collar Defence',
    desc: 'Measured defence in complex financial crime, regulatory investigations and anti-corruption proceedings.',
    image: '/images/practice_books.webp',
  },
]

export const MANIFESTO = {
  quote:
    'We do not merely practise law — we uphold the architecture of justice that our Republic was built upon. Every argument we craft, every precedent we cite, carries the weight of a Constitution forged in the fire of independence.',
  attribution: 'The Partners',
}

export const ATTORNEYS = [
  {
    name: 'Arjun Sharma',
    title: 'Managing Partner — Corporate Litigation',
    image: '/images/attorney_1_serious.webp',
  },
  {
    name: 'Priya Verma',
    title: 'Senior Partner — Constitutional Law',
    image: '/images/attorney_2_serious.webp',
  },
  {
    name: 'Rajesh Kapoor',
    title: 'Senior Partner — White Collar Defence',
    image: '/images/attorney_3_serious.webp',
  },
]

export const OFFICES = [
  { city: 'New Delhi', note: 'Headquarters' },
  { city: 'Mumbai', note: 'Corporate & Arbitration' },
  { city: 'Bengaluru', note: 'Technology & IP' },
]

/**
 * Consultation form. With no endpoint the form opens the visitor's e-mail app
 * with the message filled in. Set an endpoint (e.g. a Formspree or serverless
 * URL that accepts JSON POSTs) to submit directly instead.
 */
export const CONTACT_FORM = {
  endpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
  topics: ['Corporate Litigation', 'Constitutional Law', 'Intellectual Property', 'White Collar Defence', 'Other'],
}
