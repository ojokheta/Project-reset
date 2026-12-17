import Link from 'next/link'
import { PageHero } from './PageHero'

const WHY_ITEMS = [
  {
    num: '01 • The Shift',
    title: 'Changing Patterns',
    body: 'Misuse of prescription medicines, nicotine vaping, shisha, synthetic cannabinoids, and other substances is rising—often linked to academic pressure, peer influence, insomnia, and self-medication.',
  },
  {
    num: '02 • The Barriers',
    title: 'Help Feels Risky',
    body: 'Fear of disciplinary sanctions, social stigma, confidentiality concerns, and low awareness keep students from seeking care early when intervention matters most.',
  },
  {
    num: '03 • The Solution',
    title: 'Peers Bridge the Gap',
    body: 'Trained student advocates listen without judgment and connect peers to qualified, CDCC-approved professional care rather than letting students struggle in silence.',
  },
]

const HOW_IT_WORKS = [
  {
    num: '01 • Frontline',
    title: 'Student-Led Advocacy',
    body: 'Honest, dignity-first education and awareness across University of Ibadan halls and faculties—challenging shame without stigmatizing students.',
  },
  {
    num: '02 • Low Barrier',
    title: 'Confidential First Contact',
    body: 'Private first conversations through QR posters, online forms, anonymous question boxes, and supervised digital channels.',
  },
  {
    num: '03 • Safe Scope',
    title: 'Professional Referral & Oversight',
    body: 'CDCC-approved protocols, clear role boundaries, escalation rules, and supervision; all clinical diagnosis and care stays with qualified professionals.',
  },
]

const CDCC_SERVICES = [
  {
    tag: 'CDCC Service 01',
    title: 'Psychological & Personal Counselling',
    body: 'The professional care RESET refers into—never competes with.',
  },
  {
    tag: 'CDCC Service 02',
    title: 'Academic Support',
    body: 'Because substance-related difficulty rarely stays in one part of a student’s life.',
  },
  {
    tag: 'CDCC Service 03',
    title: 'Career Guidance',
    body: 'Part of the holistic student advancement support CDCC already provides.',
  },
  {
    tag: 'CDCC Service 04',
    title: 'Crisis Intervention & Referral',
    body: 'Including immediate escalation to University Health Services where appropriate.',
  },
]

const ETHICS_COMMITMENTS = [
  {
    tag: 'Rule 01',
    title: 'No Volunteer Diagnoses or Treats',
    body: 'Clinical care remains with qualified professionals and approved referral pathways. Peer volunteers listen, support within scope, and refer.',
  },
  {
    tag: 'Rule 02',
    title: 'Honest Confidentiality Limits',
    body: 'Where safeguarding or emergency escalation is required under applicable policy, information is escalated—and we explain that upfront.',
  },
  {
    tag: 'Rule 03',
    title: 'Collect Only What Is Necessary',
    body: 'Sensitive details are gathered only when needed and handled strictly through approved CDCC coordination systems.',
  },
  {
    tag: 'Rule 04',
    title: 'Escalate High Risk Immediately',
    body: 'Emergency and high-risk situations go straight to qualified professionals, University Health Services, or campus emergency channels.',
  },
  {
    tag: 'Rule 05',
    title: 'Participation Is Always Voluntary',
    body: 'Support is offered, never imposed. Students stay in control of what they share and every next step.',
  },
  {
    tag: 'Rule 06',
    title: 'Protect Student Identities',
    body: 'Public campaigns and reports never identify affected individuals without informed consent.',
  },
]

export function AboutView() {
  return (
    <>
      <PageHero
        badge="What Is Project RESET"
        title="A Long-Term Movement, Not a Campaign Week"
        description="RESET originates at the University of Ibadan in partnership with the Career Development & Counselling Centre (CDCC), Student Affairs Division—built for prevention, early support, peer education, and warm referrals."
        primaryCta={{ label: 'Become a Peer Advocate →', href: '/involve' }}
        secondaryCta={{ label: 'Explore Vision & Purpose', href: '/purpose' }}
      />

      <section className="about-section" aria-label="About Project RESET">
        <div className="container">
          <div className="about-inner">
            <div className="about-photo-box">
              <img
                src="/images/life-class.jpeg"
                alt="University of Ibadan students in class"
              />
              <div className="about-photo-caption">
                <span>Student Affairs Division • UI</span>
                <strong>In Partnership with CDCC</strong>
              </div>
            </div>

            <div className="about-text">
              <span className="section-tag">Executive Summary</span>
              <h2 className="section-title" style={{ display: 'block', textAlign: 'left' }}>
                Student-Led, Dignity-First Support at UI
              </h2>
              <blockquote className="about-quote">
                “RESET is the bridge, not the clinic. Peer volunteers never diagnose, never treat,
                and never quietly absorb work that belongs to professionals—which is precisely what
                makes the first conversation safe enough to have.”
              </blockquote>
              <p>
                Project RESET’s institutional starting point is a volunteer partnership with the{' '}
                <strong>Career Development &amp; Counselling Centre (CDCC)</strong>, Student Affairs
                Division. Its mandate is addiction and substance abuse prevention, advocacy, and
                peer counselling support across halls and faculties.
              </p>
              <p>
                The movement expands that brief into a scalable framework while preserving the
                original institutional role and keeping all clinical care with qualified
                professionals working through approved referral pathways.
              </p>
              <div className="about-actions">
                <Link href="/help" className="btn btn-green">
                  How RESET Connect Works →
                </Link>
                <Link href="/contact" className="btn btn-outline-green">
                  Talk to Coordination Desk
                </Link>
              </div>
            </div>
          </div>

          <div style={{ marginBottom: '3.5rem' }}>
            <h3 className="sub-block-title">How RESET Works</h3>
            <p className="sub-block-lead">
              A clear, three-part operational model built with CDCC oversight.
            </p>
            <div className="three-col-grid">
              {HOW_IT_WORKS.map((item) => (
                <article key={item.title} className="classic-card">
                  <span className="classic-card-num">{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>

          <div id="why-reset" style={{ marginBottom: '3.5rem' }}>
            <h3 className="sub-block-title">Why RESET Exists</h3>
            <p className="sub-block-lead">
              Understanding the realities students face—and why punitive approaches keep people from getting help.
            </p>
            <div className="three-col-grid">
              {WHY_ITEMS.map((item) => (
                <article key={item.title} className="classic-card">
                  <span className="classic-card-num">{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '3.5rem' }}>
            <h3 className="sub-block-title">Institutional Context — Rooted in CDCC</h3>
            <p className="sub-block-lead">
              RESET complements CDCC’s existing psychological, academic, and career functions rather than replacing them.
            </p>
            <div className="roles-grid" style={{ marginBottom: 0 }}>
              {CDCC_SERVICES.map((svc) => (
                <article key={svc.title} className="role-card">
                  <span className="role-badge">{svc.tag}</span>
                  <h3>{svc.title}</h3>
                  <p>{svc.body}</p>
                </article>
              ))}
            </div>
          </div>

          <div id="ethics">
            <h3 className="sub-block-title">Safeguarding &amp; Ethics — The Rules We Do Not Bend</h3>
            <p className="sub-block-lead">
              Clear referral, supervision, and incident-response protocols are built into the movement’s design.
            </p>
            <div className="roles-grid" style={{ marginBottom: 0 }}>
              {ETHICS_COMMITMENTS.map((rule) => (
                <article key={rule.tag} className="role-card">
                  <span className="role-badge">{rule.tag}</span>
                  <h3>{rule.title}</h3>
                  <p>{rule.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
