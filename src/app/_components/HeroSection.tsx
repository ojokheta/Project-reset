import Link from 'next/link'

const HERO_PILLARS = [
  {
    tag: '01 • Prevention',
    title: 'Early Education',
    desc: 'Honest, stigma-free awareness across halls and faculties before harm escalates.',
    image: '/images/image1.webp',
    alt: 'Foundation outreach and student education at University of Ibadan',
    href: '/about',
  },
  {
    tag: '02 • First Contact',
    title: 'RESET Connect',
    desc: 'Private, low-barrier entry points via QR posters, online forms, and trained peers.',
    image: '/images/image2.webp',
    alt: 'Campus peer connection and support outreach',
    href: '/help',
  },
  {
    tag: '03 • Warm Referral',
    title: 'CDCC & UHS Care',
    desc: 'Safe, supervised introductions to qualified professionals and approved clinical pathways.',
    image: '/images/image3.webp',
    alt: 'University support network and referral pathways',
    href: '/help',
  },
  {
    tag: '04 • Recovery',
    title: 'Healthy Community',
    desc: 'Recovery-friendly student circles and routines that support lasting renewal.',
    image: '/images/image4.webp',
    alt: 'Students thriving in a recovery-friendly community',
    href: '/purpose',
  },
]

const PATHWAY_STEPS = [
  {
    pill: 'Step 01',
    title: 'Reach Out',
    sub: 'Safe & Voluntary',
    desc: 'Scan a QR code, submit the online form, or message a peer volunteer.',
    highlight: false,
  },
  {
    pill: 'Step 02',
    title: 'Be Heard',
    sub: 'Peer Listens First',
    desc: 'A trained student advocate listens privately—no diagnosis or lecture.',
    highlight: false,
  },
  {
    pill: 'Step 03',
    title: 'Stay Safe',
    sub: 'No Sanctions',
    desc: 'Support is non-punitive, confidential, and clear about safeguarding limits.',
    highlight: true,
  },
  {
    pill: 'Step 04',
    title: 'Warm Referral',
    sub: 'CDCC & UHS',
    desc: 'We connect you directly to qualified professionals when clinical care fits.',
    highlight: false,
  },
  {
    pill: 'Step 05',
    title: 'Keep Going',
    sub: 'Ongoing Support',
    desc: 'Follow-up and recovery-friendly peer routines help keep the door open.',
    highlight: false,
  },
]

export function HeroSection() {
  return (
    <>
      <section id="top" className="home-hero" aria-label="Welcome to Project RESET">
        <div className="container">
          <div className="hero-top-header">
            <span className="hero-badge">
              Student-Led Movement • University of Ibadan × CDCC
            </span>
            <h1 className="hero-title">
              Reset Your Choices. Rebuild Your Life.
            </h1>
            <div className="hero-tagline">RESET · REBUILD · RECOVER · RISE</div>
            <p className="hero-caption">
              <strong>Project RESET</strong> is a long-term, student-led movement originating at the
              University of Ibadan for addiction and substance-abuse prevention, early support,
              peer education, and warm referrals—so asking for help feels safe, private, and possible.
            </p>
            <div className="hero-actions">
              <Link href="/help" className="btn btn-lime">
                RESET Connect (Get Help) →
              </Link>
              <Link href="/contact" className="btn btn-outline-green">
                Talk to Us Privately
              </Link>
              <Link href="/about" className="btn btn-green">
                How RESET Works
              </Link>
            </div>
          </div>

          <div className="hero-4-grid">
            {HERO_PILLARS.map((card) => (
              <Link key={card.title} href={card.href} className="hero-vertical-card">
                <img
                  src={card.image}
                  alt={card.alt}
                  className="hero-vertical-img"
                />
                <div className="hero-vertical-scrim">
                  <span className="card-pillar-tag">{card.tag}</span>
                  <h2 className="card-pillar-title">{card.title}</h2>
                  <p className="card-pillar-desc">{card.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pathway-strip" aria-label="How Seeking Help Works">
        <div className="container">
          <div className="pathway-grid">
            {PATHWAY_STEPS.map((step) => (
              <div
                key={step.pill}
                className={`pathway-card${step.highlight ? ' is-highlighted' : ''}`}
              >
                <span className="pathway-pill">{step.pill}</span>
                <div className="pathway-step-title">{step.title}</div>
                <div className="pathway-sub">{step.sub}</div>
                <p className="pathway-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
