import Link from 'next/link'
import { HeroSection } from './_components/HeroSection'
import { MissionVisionCards } from './_components/PurposeView'

const PORTAL_SECTIONS = [
  {
    tag: 'Page 01 • Foundation',
    title: 'About Project RESET',
    desc: 'How RESET works with CDCC, why RESET exists, and our 6 safeguarding commitments.',
    href: '/about',
    cta: 'Read About Us →',
  },
  {
    tag: 'Page 02 • Strategy',
    title: 'Purpose & 2026–2030 Roadmap',
    desc: 'Three core focus areas, five operating purposes, and our 5-year expansion plan.',
    href: '/purpose',
    cta: 'View Purpose →',
  },
  {
    tag: 'Page 03 • Support',
    title: 'Get Help (RESET Connect)',
    desc: 'Confidential first contact, what to expect, approved care pathways, and straight FAQs.',
    href: '/help',
    cta: 'Get Support →',
  },
  {
    tag: 'Page 04 • Volunteering',
    title: 'Get Involved & Training',
    desc: '8 supervised volunteer roles, 10-module training curriculum table, and campus campaigns.',
    href: '/involve',
    cta: 'Join the Team →',
  },
  {
    tag: 'Page 05 • Desk',
    title: 'Contact Coordination Desk',
    desc: 'Send a private message, reach the WhatsApp desk, or connect with CDCC at UI.',
    href: '/contact',
    cta: 'Write to Us →',
  },
]

export default function Home() {
  return (
    <>
      <HeroSection />
      <MissionVisionCards />

      <section className="portal-banner-section" aria-label="Explore Project RESET Pages">
        <div className="container">
          <div className="portal-gateway-banner">
            <h2>Explore the Full Project RESET Portal</h2>
            <p>
              Navigate directly to any section using the pages below, the top navigation menu, or
              the <strong>PREV / HOME / NEXT</strong> bar at the bottom of your screen.
            </p>

            <div className="portal-directory-grid">
              {PORTAL_SECTIONS.map((item) => (
                <Link key={item.href} href={item.href} className="portal-dir-card">
                  <div>
                    <div className="portal-dir-tag">{item.tag}</div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                  <span className="portal-dir-link">{item.cta}</span>
                </Link>
              ))}
            </div>

            <Link href="/about" className="btn btn-lime" style={{ padding: '1rem 2.2rem' }}>
              Start Reading: About Project RESET →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
