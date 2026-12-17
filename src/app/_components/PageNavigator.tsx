'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const PAGE_SEQUENCE = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/purpose', label: 'Purpose' },
  { path: '/help', label: 'Get Help' },
  { path: '/involve', label: 'Get Involved' },
  { path: '/contact', label: 'Contact' },
] as const

/**
 * Persistent sequential page navigation dock (`« PREV`, `↑ HOME`, `NEXT »`,
 * `LANDING PAGE`), matching the reference site's `.nav-control-dock`.
 */
export function PageNavigator() {
  const pathname = usePathname() || '/'
  const normalized = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname

  const foundIndex = PAGE_SEQUENCE.findIndex((item) => item.path === normalized)
  const currentIndex = foundIndex === -1 ? 0 : foundIndex

  const prevIndex = currentIndex > 0 ? currentIndex - 1 : PAGE_SEQUENCE.length - 1
  const nextIndex = currentIndex < PAGE_SEQUENCE.length - 1 ? currentIndex + 1 : 0

  const prevPage = PAGE_SEQUENCE[prevIndex]
  const nextPage = PAGE_SEQUENCE[nextIndex]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <nav className="page-navigator" aria-label="Page Sequence Navigation">
      <div className="nav-control-dock">
        <Link
          href={prevPage.path}
          className="nav-btn nav-btn-prev"
          title={`Previous Page: ${prevPage.label}`}
        >
          <span aria-hidden="true">«</span> PREV
        </Link>

        <button
          type="button"
          className="nav-btn nav-btn-home"
          onClick={scrollToTop}
          title="Return to Top of Page"
        >
          <span aria-hidden="true">↑</span> HOME
        </button>

        <Link
          href={nextPage.path}
          className="nav-btn nav-btn-next"
          title={`Next Page: ${nextPage.label}`}
        >
          NEXT <span aria-hidden="true">»</span>
        </Link>

        <Link
          href="/"
          className="nav-btn nav-btn-landing"
          title="Go to Landing Page"
        >
          LANDING PAGE
        </Link>
      </div>
    </nav>
  )
}
