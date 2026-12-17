'use client'

import { useState } from 'react'

/**
 * Classic sticky institutional header + coordinate sub-header bar,
 * modeled after the reference portal navigation.
 */
export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="site-header" role="banner">
        <div className="container header-inner">
          <a href="#top" className="site-logo" onClick={closeMenu}>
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
          </a>

          <nav className="site-nav" aria-label="Primary Navigation">
            <ul className="nav-menu">
              <li className="nav-item">
                <a href="#top" className="nav-link">
                  Home
                </a>
              </li>
              <li className="nav-item has-dropdown">
                <a href="#about" className="nav-link">
                  About <span className="dropdown-chevron" aria-hidden="true">▾</span>
                </a>
                <div className="nav-flyout" role="menu">
                  <div className="flyout-header">
                    <span className="flyout-badge">Movement Overview</span>
                    <h4>About Project RESET</h4>
                  </div>
                  <ul className="flyout-list">
                    <li>
                      <a href="#about" className="flyout-link">
                        <span className="flyout-item-name">How RESET Works</span>
                        <span className="flyout-item-desc">
                          Student-led advocacy, confidential contact &amp; CDCC referral
                        </span>
                      </a>
                    </li>
                    <li>
                      <a href="#why-reset" className="flyout-link">
                        <span className="flyout-item-name">Why RESET Exists</span>
                        <span className="flyout-item-desc">
                          The shift, barriers to care, and our peer solution
                        </span>
                      </a>
                    </li>
                    <li>
                      <a href="#ethics" className="flyout-link">
                        <span className="flyout-item-name">Safeguarding &amp; Ethics</span>
                        <span className="flyout-item-desc">
                          Scope limits, privacy boundaries, and escalation rules
                        </span>
                      </a>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="nav-item has-dropdown">
                <a href="#purpose" className="nav-link">
                  Purpose <span className="dropdown-chevron" aria-hidden="true">▾</span>
                </a>
                <div className="nav-flyout" role="menu">
                  <div className="flyout-header">
                    <span className="flyout-badge">Strategy &amp; Mandate</span>
                    <h4>Vision, Mission &amp; Core Areas</h4>
                  </div>
                  <ul className="flyout-list">
                    <li>
                      <a href="#mission-vision" className="flyout-link">
                        <span className="flyout-item-name">Mission &amp; Vision</span>
                        <span className="flyout-item-desc">
                          Prevent, equip, connect — starting at UI
                        </span>
                      </a>
                    </li>
                    <li>
                      <a href="#purpose" className="flyout-link">
                        <span className="flyout-item-name">Three Core Areas</span>
                        <span className="flyout-item-desc">
                          Prevention, Peer Support &amp; Research &amp; Scale
                        </span>
                      </a>
                    </li>
                    <li>
                      <a href="#roadmap" className="flyout-link">
                        <span className="flyout-item-name">2026 Action Plan &amp; Roadmap</span>
                        <span className="flyout-item-desc">
                          2026 launch phases through 2030+ expansion
                        </span>
                      </a>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="nav-item">
                <a href="#get-help" className="nav-link">
                  Get Help
                </a>
              </li>
              <li className="nav-item">
                <a href="#get-involved" className="nav-link">
                  Get Involved
                </a>
              </li>
              <li className="nav-item">
                <a href="#contact" className="nav-link">
                  Contact
                </a>
              </li>
              <li className="nav-item">
                <a href="#get-help" className="btn btn-lime nav-btn-cta">
                  RESET Connect
                </a>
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
              <a href="#top" onClick={closeMenu}>Home</a>
            </li>
            <li>
              <a href="#about" onClick={closeMenu}>About RESET</a>
            </li>
            <li>
              <a href="#purpose" onClick={closeMenu}>Purpose &amp; Core Areas</a>
            </li>
            <li>
              <a href="#get-help" onClick={closeMenu}>Get Help (RESET Connect)</a>
            </li>
            <li>
              <a href="#get-involved" onClick={closeMenu}>Get Involved &amp; Training</a>
            </li>
            <li>
              <a href="#contact" onClick={closeMenu}>Talk to Us (Contact)</a>
            </li>
          </ul>
          <a href="#get-help" className="btn btn-lime" onClick={closeMenu}>
            RESET Connect →
          </a>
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
            <a href="#contact">✉️ Confidential Contact Form</a>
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
