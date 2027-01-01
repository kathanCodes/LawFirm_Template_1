import { useEffect } from 'react'

/** Adds `visible` to every `.reveal` element inside `ref` the first time it scrolls into view. */
export default function useReveal(ref, threshold = 0.15) {
  useEffect(() => {
    const root = ref.current
    if (!root) return undefined
    const els = root.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible'))
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ref, threshold])
}
