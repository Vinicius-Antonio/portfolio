import { useEffect, useRef } from 'react'

export function useScrollReveal(threshold = 0.02, rootMargin = '0px 0px -40px 0px') {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      element.classList.add('revealed')
      return
    }

    const rect = element.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.98) {
      element.classList.add('revealed')
      return
    }

    element.classList.add('reveal')

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
          observer.unobserve(entry.target)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [threshold, rootMargin])

  return ref
}
