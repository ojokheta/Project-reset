'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

/**
 * Classic sticky institutional header + coordinate sub-header bar,
 * wired to multi-page Next.js routes.
 */
export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname() || '/'

  const isCurrent = (path: string) =>
    path === '/' ? pathname === '/' : pathname.startsWith(path)

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="site-header" role="banner">
        <div className="container header-inner">
          <Link href="/" className="site-logo" onClick={closeMenu}>
            <img
              src="/images/logo.jpeg"
              alt="Project RESET Logo"
              className="logo-img"
              width={48}
              height={44}
            />
            <span>
              <span className="logo-title">PROJECT RESET</span>
              <span className="logo-subtitle">University of Ibadan • CDCC</span>
            </span>
          </Link>

          <nav className="site-nav" aria-label="Primary Navigation">
            <ul className="nav-menu">
              <li className="nav-item">
                <Link
                  href="/"
                  className={`nav-link${isCurrent('/') ? ' current' : ''}`}
                >
                  Home
                </Link>
              </li>
              <li className="nav-item has-dropdown">
                <Link
                  href="/about"
                  className={`nav-link${isCurrent('/about') ? ' current' : ''}`}
                >
                  About <span className="dropdown-chevron" aria-hidden="true">▾</span>
                </Link>
                <div className="nav-flyout" role="menu">
                  <div className="flyout-header">
                    <span className="flyout-badge">Movement Overview</span>
                    <h4>About Project RESET</h4>
                  </div>
                  <ul className="flyout-list">
                    <li>
                      <Link href="/about" className="flyout-link">
                        <span className="flyout-item-name">How RESET Works</span>
                        <span className="flyout-item-desc">
                          Student-led advocacy, confidential contact &amp; CDCC referral
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link href="/about#why-reset" className="flyout-link">
                        <span className="flyout-item-name">Why RESET Exists</span>
                        <span className="flyout-item-desc">
                          The shift, barriers to care, and our peer solution
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link href="/about#ethics" className="flyout-link">
                        <span className="flyout-item-name">Safeguarding &amp; Ethics</span>
                        <span className="flyout-item-desc">
                          Scope limits, privacy boundaries, and escalation rules
                        </span>
                      </Link>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="nav-item has-dropdown">
                <Link
                  href="/purpose"
                  className={`nav-link${isCurrent('/purpose') ? ' current' : ''}`}
                >
                  Purpose <span className="dropdown-chevron" aria-hidden="true">▾</span>
                </Link>
                <div className="nav-flyout" role="menu">
                  <div className="flyout-header">
                    <span className="flyout-badge">Strategy &amp; Mandate</span>
                    <h4>Vision, Mission &amp; Core Areas</h4>
                  </div>
                  <ul className="flyout-list">
                    <li>
                      <Link href="/purpose" className="flyout-link">
                        <span className="flyout-item-name">Mission, Vision &amp; Core Areas</span>
                        <span className="flyout-item-desc">
                          Prevention, Peer Support &amp; Research &amp; Scale
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link href="/purpose#purposes" className="flyout-link">
                        <span className="flyout-item-name">Five Operating Purposes</span>
                        <span className="flyout-item-desc">
                          What drives our campus programmes and choices
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link href="/purpose#roadmap" className="flyout-link">
                        <span className="flyout-item-name">2026 Action Plan &amp; Roadmap</span>
                        <span className="flyout-item-desc">
                          2026 launch phases through 2030+ expansion
                        </span>
                      </Link>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="nav-item">
                <Link
                  href="/help"
                  className={`nav-link${isCurrent('/help') ? ' current' : ''}`}
                >
                  Get Help
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  href="/involve"
                  className={`nav-link${isCurrent('/involve') ? ' current' : ''}`}
                >
                  Get Involved
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  href="/contact"
                  className={`nav-link${isCurrent('/contact') ? ' current' : ''}`}
                >
                  Contact
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/help" className="btn btn-lime nav-btn-cta">
                  RESET Connect
                </Link>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            className="mobile-nav-toggle"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="hamburger-bar" />
            <span className="hamburger-bar" />
            <span className="hamburger-bar" />
          </button>
        </div>

        <div className={`mobile-drawer${menuOpen ? ' is-open' : ''}`}>
          <ul>
            <li>
              <Link href="/" onClick={closeMenu}>Home</Link>
            </li>
            <li>
              <Link href="/about" onClick={closeMenu}>About RESET</Link>
            </li>
            <li>
              <Link href="/purpose" onClick={closeMenu}>Purpose &amp; Roadmap</Link>
            </li>
            <li>
              <Link href="/help" onClick={closeMenu}>Get Help (RESET Connect)</Link>
            </li>
            <li>
              <Link href="/involve" onClick={closeMenu}>Get Involved &amp; Training</Link>
            </li>
            <li>
              <Link href="/contact" onClick={closeMenu}>Talk to Us (Contact)</Link>
            </li>
          </ul>
          <Link href="/help" className="btn btn-lime" onClick={closeMenu}>
            RESET Connect →
          </Link>
        </div>
      </header>

      <aside className="sub-header-bar" aria-label="Campus Coordinates and Support Standards">
        <div className="container top-bar-inner">
          <div className="top-bar-contact">
            <span>📍 CDCC, Student Affairs Division, University of Ibadan</span>
            <span className="top-bar-divider">•</span>
            <a href="https://wa.me/2347047027605" target="_blank" rel="noopener noreferrer">
              💬 WhatsApp Desk: +234 704 702 7605
            </a>
            <span className="top-bar-divider">•</span>
            <Link href="/contact">✉️ Confidential Contact Form</Link>
          </div>
          <div className="top-bar-pills">
            <span className="status-pill">Student-Led Movement</span>
            <span className="status-pill">Confidential First Contact</span>
            <span className="status-pill">Non-Judgmental • No Sanctions</span>
          </div>
        </div>
      </aside>
    </>
  )
}
