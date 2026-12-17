import Link from 'next/link'
import { PageNavigator } from './PageNavigator'

export function SiteFooter() {
  return (
    <>
      <footer className="site-footer" role="contentinfo">
        <div className="container">
          <div className="footer-grid">
            {/* Col 1: Brand & Mandate */}
            <div>
              <h3 className="footer-heading">Project RESET</h3>
              <p style={{ fontSize: '0.92rem', lineHeight: 1.65, marginBottom: '0.9rem' }}>
                A long-term, student-led movement for addiction and substance-abuse prevention,
                early support, peer education, and warm referral linkage—originating at the
                University of Ibadan with the CDCC, Student Affairs Division.
              </p>
              <p
                style={{
                  color: 'var(--brand-lime)',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  letterSpacing: '0.14em',
                }}
              >
                RESET · REBUILD · RECOVER · RISE
              </p>
              <div className="footer-socials">
                <a
                  href="https://www.instagram.com/1projectreset?psln=MXhtMGV5Y2gxY2M2eQ=="
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  IG
                </a>
                <a
                  href="https://www.tiktok.com/@1projectreset"
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  title="TikTok"
                >
                  TT
                </a>
                <a
                  href="https://wa.me/2347047027605"
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  title="WhatsApp"
                >
                  WA
                </a>
              </div>
            </div>

            {/* Col 2: Quick Links */}
            <div>
              <h3 className="footer-heading">Quick Links</h3>
              <ul className="footer-links">
                <li>
                  <Link href="/">Home / Overview</Link>
                </li>
                <li>
                  <Link href="/about">About &amp; How RESET Works</Link>
                </li>
                <li>
                  <Link href="/about#ethics">Safeguarding &amp; Ethics</Link>
                </li>
                <li>
                  <Link href="/purpose">Purpose &amp; Core Areas</Link>
                </li>
                <li>
                  <Link href="/purpose#roadmap">2026 Action Plan &amp; Roadmap</Link>
                </li>
                <li>
                  <Link href="/help">Get Help (RESET Connect)</Link>
                </li>
                <li>
                  <Link href="/involve">Volunteer Structure &amp; Training</Link>
                </li>
                <li>
                  <Link href="/contact">Private Contact Form</Link>
                </li>
              </ul>
            </div>

            {/* Col 3: Approved Pathways */}
            <div>
              <h3 className="footer-heading">Support Pathways</h3>
              <p style={{ fontSize: '0.9rem', marginBottom: '0.6rem' }}>
                <strong style={{ color: 'var(--brand-lime)' }}>RESET Connect:</strong> Confidential
                first contact with a trained student peer.
              </p>
              <p style={{ fontSize: '0.9rem', marginBottom: '0.6rem' }}>
                <strong style={{ color: 'var(--brand-lime)' }}>CDCC Counselling:</strong>{' '}
                Professional psychological, academic, and career guidance.
              </p>
              <p style={{ fontSize: '0.9rem', marginBottom: '0.6rem' }}>
                <strong style={{ color: 'var(--brand-lime)' }}>University Health Services:</strong>{' '}
                Clinical medical care and specialist referrals.
              </p>
              <p
                style={{
                  fontSize: '0.86rem',
                  marginTop: '0.85rem',
                  paddingTop: '0.65rem',
                  borderTop: '1px solid rgba(163, 230, 53, 0.25)',
                }}
              >
                <strong style={{ color: 'var(--brand-lime)' }}>Standards:</strong> Voluntary,
                non-judgmental, no disciplinary sanctions.
              </p>
            </div>

            {/* Col 4: Campus & Direct Contact */}
            <div>
              <h3 className="footer-heading">University of Ibadan</h3>
              <div className="footer-contact">
                <p>
                  <strong>Institutional Partner:</strong>
                  <br />
                  Career Development &amp; Counselling Centre (CDCC), Student Affairs Division,
                  University of Ibadan, Nigeria.
                </p>
                <p>
                  <strong>WhatsApp Desk:</strong>
                  <br />
                  <a
                    href="https://wa.me/2347047027605"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--brand-lime)', fontWeight: 700 }}
                  >
                    +234 704 702 7605
                  </a>
                </p>
                <p>
                  <strong>Coordination Form:</strong>
                  <br />
                  <Link href="/contact" style={{ color: 'var(--brand-lime)', fontWeight: 700 }}>
                    Write to the RESET Desk →
                  </Link>
                </p>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2026 Project RESET · University of Ibadan · CDCC, Student Affairs Division.</p>
            <p>In an emergency, contact campus security or local emergency services immediately.</p>
          </div>
        </div>

        <PageNavigator />
      </footer>

      <div className="floating-actions" aria-label="Quick Support">
        <a
          href="https://wa.me/2347047027605"
          target="_blank"
          rel="noopener noreferrer"
          className="float-whatsapp"
        >
          💬 WhatsApp Help
        </a>
      </div>
    </>
  )
}
