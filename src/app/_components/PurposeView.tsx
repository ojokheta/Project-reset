import Link from 'next/link'
import { PageHero } from './PageHero'

const CORE_AREAS = [
  {
    tag: 'Focus Area 01',
    audience: 'Campus-Wide',
    title: 'Prevention & Education',
    lead: 'Reach students early—before harm escalates.',
    accent: 'accent-lime',
    points: [
      { label: 'Education', text: 'Campus campaigns, hall & faculty visits, workshops, and practical life skills.' },
      { label: 'Advocacy', text: 'Stigma-reducing, health-centred messaging across student communities.' },
      { label: 'Recovery Culture', text: 'Peer communities and healthy routines alongside professional care.' },
    ],
  },
  {
    tag: 'Focus Area 02',
    audience: 'First Contact',
    title: 'Peer Support & RESET Connect',
    lead: 'A safer first step, linked directly to real care.',
    accent: '',
    points: [
      { label: 'Peer Advocates', text: 'Trained to listen within scope—no diagnosis, no lecture, and no pressure.' },
      { label: 'Low-Barrier Access', text: 'Confidential, anonymous QR, online form, and peer entry points.' },
      { label: 'Warm Referrals', text: 'Direct linkage to CDCC, University Health Services, and approved care.' },
    ],
  },
  {
    tag: 'Focus Area 03',
    audience: 'Long-Term Scale',
    title: 'Research & Scale',
    lead: 'Learn what works and grow responsibly.',
    accent: 'accent-green',
    points: [
      { label: 'Evidence', text: 'Ethical needs assessments, baseline tracking, and annual impact reviews.' },
      { label: 'Digital Access', text: 'Verified referral directories and practical self-guided resources.' },
      { label: 'Partnerships', text: 'University units, NGOs, health professionals, and youth networks.' },
    ],
  },
]

const OPERATING_PURPOSES = [
  {
    num: 'Purpose 01',
    title: 'Prevent Before Crisis',
    body: 'Deliver practical, evidence-informed education before harmful use escalates.',
  },
  {
    num: 'Purpose 02',
    title: 'Make Help Easier',
    body: 'Create approachable, confidential, and non-judgmental entry points into support.',
  },
  {
    num: 'Purpose 03',
    title: 'Mobilize Students',
    body: 'Train responsible peer advocates who can identify concerns, listen safely, and refer appropriately.',
  },
  {
    num: 'Purpose 04',
    title: 'Change the Narrative',
    body: 'Challenge shame, misinformation, and normalization without stigmatizing people who use substances.',
  },
  {
    num: 'Purpose 05',
    title: 'Build a Replicable Model',
    body: 'Document what works at UI so other Nigerian institutions and communities can adapt it responsibly.',
  },
]

const MILESTONES_2026 = [
  {
    phase: 'Phase 01 • Alignment',
    title: 'Align & Approve',
    body: 'Confirm scope, CDCC oversight, workspace/intake systems, volunteer roles, and safeguarding/referral protocols before peer support begins.',
  },
  {
    phase: 'Phase 02 • Readiness',
    title: 'Prepare & Train',
    body: 'Finalise educational materials, map halls and faculties, run orientation and 10-module training, and establish baseline measures.',
  },
  {
    phase: 'Phase 03 • Activation',
    title: 'Launch & Learn',
    body: 'Launch initial campus awareness after approvals (24–28 Aug 2026 focus), gather student feedback, and report early impact.',
  },
]

export function MissionVisionCards() {
  return (
    <section id="mission-vision" className="gateway-section" aria-label="Mission and Vision">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">What We Do Every Day • Where We Are Going</span>
          <h2 className="section-title">Our Mission &amp; Vision</h2>
        </div>

        <div className="gateway-grid">
          <div className="gateway-card mission">
            <div>
              <span className="section-tag">Mission Statement</span>
              <h3>Prevent, Equip, and Connect</h3>
              <p>
                We reduce substance-misuse harm through credible education, safe early-help
                pathways, peer support, and warm referrals to professional care—starting at the
                University of Ibadan and expanding across Nigeria, Africa, and the world.
              </p>
              <div className="gateway-perks">
                <div className="perk-item"><span>✓</span> Credible, evidence-informed campus education</div>
                <div className="perk-item"><span>✓</span> Safe, non-punitive first-contact pathways</div>
                <div className="perk-item"><span>✓</span> Warm handovers to CDCC &amp; University Health Services</div>
              </div>
            </div>
            <Link href="/help" className="btn btn-lime">
              Explore RESET Connect →
            </Link>
          </div>

          <div className="gateway-card vision">
            <div>
              <span className="section-tag">Vision Statement</span>
              <h3>Healthy, Purposeful Student Lives</h3>
              <p>
                A world where students and young people can choose healthy, purposeful lives free
                from the destructive effects of substance misuse and addiction—and where seeking
                help is met with dignity, confidentiality, compassion, and practical support.
              </p>
              <div className="gateway-perks">
                <div className="perk-item"><span>✓</span> Seeking help made easier than hiding</div>
                <div className="perk-item"><span>✓</span> Dignity and privacy protected at every step</div>
                <div className="perk-item"><span>✓</span> A replicable student support model from UI outward</div>
              </div>
            </div>
            <Link href="/purpose" className="btn btn-outline-green">
              See Our Core Areas →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function PurposeView() {
  return (
    <>
      <PageHero
        badge="Vision · Mission · Purpose"
        title="A Renewal Movement, Not a Punitive Campaign"
        description="RESET • REBUILD • RECOVER • RISE. Everything we build emphasizes second chances, practical courage, early prevention, and responsible scale."
        primaryCta={{ label: 'Get Involved →', href: '/involve' }}
        secondaryCta={{ label: 'Partner With Us', href: '/contact' }}
      />

      <MissionVisionCards />

      <section className="purpose-section" aria-label="Core Areas and Operating Purposes">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Strategy &amp; Programmes</span>
            <h2 className="section-title">Three Core Areas of Work</h2>
            <p className="section-subtext">
              Streamlined into three focus areas covering campus prevention, confidential peer
              connection, and ethical long-term scale.
            </p>
          </div>

          <div className="three-col-grid" style={{ marginBottom: '3.75rem' }}>
            {CORE_AREAS.map((area) => (
              <article key={area.title} className={`core-card ${area.accent}`}>
                <div className="core-card-header">
                  <span className="section-tag" style={{ marginBottom: 0 }}>
                    {area.tag}
                  </span>
                  <span className="core-card-tag">{area.audience}</span>
                </div>
                <h3>{area.title}</h3>
                <p className="lead">{area.lead}</p>
                <ul>
                  {area.points.map((pt) => (
                    <li key={pt.label}>
                      <strong>{pt.label}:</strong> {pt.text}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div id="purposes">
            <h3 className="sub-block-title">Five Operating Purposes</h3>
            <p className="sub-block-lead">
              Each commitment decides what programmes we run, what we decline, and how we measure impact.
            </p>
            <div className="roles-grid" style={{ marginBottom: 0 }}>
              {OPERATING_PURPOSES.map((item) => (
                <article key={item.num} className="role-card">
                  <span className="role-badge">{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="roadmap" className="roadmap-section" aria-label="2026 Action Plan and Five-Year Roadmap">
        <div className="container">
          <div className="roadmap-header">
            <span
              className="hero-badge"
              style={{
                background: 'rgba(163, 230, 53, 0.16)',
                color: 'var(--brand-lime)',
                borderColor: 'var(--brand-lime)',
              }}
            >
              2026 Action Plan &amp; Five-Year Roadmap
            </span>
            <h2 className="roadmap-title">RESET 2026–2030+</h2>
            <div className="roadmap-expo-box">
              Start Local • Learn Deeply • Scale Responsibly
            </div>
            <p className="roadmap-desc">
              Beginning at the University of Ibadan in 2026 with three disciplined launch phases,
              and expanding across Nigerian universities and African youth networks through 2030+.
            </p>
          </div>

          <div className="roadmap-pills">
            <span className="roadmap-pill">Phase 1: 2026–2027 Foundation (UI)</span>
            <span className="roadmap-pill">Phase 2: 2027–2028 Campus Expansion</span>
            <span className="roadmap-pill">Phase 3: 2028–2029 Nigeria Network</span>
            <span className="roadmap-pill">Phase 4: 2029–2030+ Africa &amp; Global</span>
          </div>

          <div className="dark-cards-grid">
            {MILESTONES_2026.map((m) => (
              <article key={m.title} className="dark-card">
                <span className="dark-card-tag">{m.phase}</span>
                <h3>{m.title}</h3>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
