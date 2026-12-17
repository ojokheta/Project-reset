'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Simple, understated IntersectionObserver fade-in for below-the-fold sections
 * and cards — re-initializes on route changes across the multi-page site.
 */
export function SimpleReveal() {
  const pathname = usePathname()

  useEffect(() => {
    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        'main section, .hero-vertical-card, .pathway-card, .gateway-card, .classic-card, .core-card, .role-card, .dark-card',
      ),
    )

    if (!targets.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('classic-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -5% 0px', threshold: 0.04 },
    )

    for (const node of targets) {
      node.classList.add('classic-reveal')
      const rect = node.getBoundingClientRect()
      if (rect.top < window.innerHeight * 1.02) {
        node.classList.add('classic-visible')
      } else {
        observer.observe(node)
      }
    }

    document.documentElement.classList.add('classic-motion-ready')

    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('classic-motion-ready')
    }
  }, [pathname])

  return null
}
