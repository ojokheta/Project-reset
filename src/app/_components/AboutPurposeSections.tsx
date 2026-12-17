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

export function AboutPurposeSections() {
  return (
    <>
      {/* Mission & Vision 2-Column Gateway */}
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
              <a href="#get-help" className="btn btn-lime">
                Explore RESET Connect →
              </a>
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
              <a href="#purpose" className="btn btn-outline-green">
                See Our Core Areas →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Project RESET (Framed Photo + Blockquote + 3-col grids) */}
      <section id="about" className="about-section" aria-label="About Project RESET">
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
              <span className="section-tag">About Project RESET</span>
              <h2 className="section-title" style={{ display: 'block', textAlign: 'left' }}>
                Student-Led, Dignity-First Support at UI
              </h2>
              <blockquote className="about-quote">
                “RESET is the bridge, not the clinic. Peer volunteers never diagnose, never treat,
                and never quietly absorb work that belongs to professionals—which is precisely what
                makes the first conversation safe enough to have.”
              </blockquote>
              <p>
                Project RESET originates at the University of Ibadan in formal volunteer partnership
                with the <strong>Career Development &amp; Counselling Centre (CDCC)</strong>,
                Student Affairs Division. Rather than replacing medical or psychological care, RESET
                strengthens the frontline bridge across halls and faculties.
              </p>
              <p>
                When young people have accurate information, practical coping skills, a safe
                peer-level entry point, and a clear referral path, harm is addressed earlier and
                more students reach qualified care without shame.
              </p>
              <div className="about-actions">
                <a href="#get-help" className="btn btn-green">
                  How RESET Connect Works →
                </a>
                <a href="#contact" className="btn btn-outline-green">
                  Talk to Coordination Desk
                </a>
              </div>
            </div>
          </div>

          {/* How RESET works */}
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

          {/* Why RESET exists */}
          <div id="why-reset" style={{ marginBottom: '3.5rem' }}>
            <h3 className="sub-block-title">Why RESET Exists</h3>
            <p className="sub-block-lead">
              Understanding the realities students face—and why traditional punitive approaches fail.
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

          {/* Safeguarding & Ethics */}
          <div id="ethics">
            <h3 className="sub-block-title">Safeguarding &amp; Ethics — The Rules We Do Not Bend</h3>
            <p className="sub-block-lead">
              Clear referral, supervision, and incident-response protocols are built into the movement’s foundation.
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

      {/* Purpose & Core Areas */}
      <section id="purpose" className="purpose-section" aria-label="Purpose and Core Areas">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Strategy &amp; Programmes</span>
            <h2 className="section-title">Core Areas of Work</h2>
            <p className="section-subtext">
              Everything Project RESET does is organized into three practical pillars designed for
              campus impact and long-term sustainability.
            </p>
          </div>

          {/* Featured Dark Console Box (matching KKCI console pattern) */}
          <div className="desk-console">
            <div className="console-badge">
              <span className="console-dot" aria-hidden="true" />
              RESET CONNECT • CONFIDENTIAL FIRST-CONTACT DESK
            </div>
            <div className="console-content">
              <div className="console-text">
                <h3>Ask for Help Without Being Defined by It</h3>
                <p>
                  Whether you are worried about your own habits, concerned about a roommate or
                  friend, or simply looking for honest information—you can reach out privately
                  without fear of sanctions.
                </p>
                <div className="console-meta">
                  <span>Scope: <strong>Peer Listening &amp; Warm Referral</strong></span>
                  <span>Oversight: <strong>CDCC, Student Affairs (UI)</strong></span>
                  <span>Access: <strong>Voluntary &amp; Non-Judgmental</strong></span>
                </div>
              </div>
              <div className="console-actions">
                <a href="#contact" className="btn btn-lime">
                  Send a Private Message →
                </a>
                <a href="#faq" className="btn btn-outline-light">
                  Read Straight Answers (FAQ)
                </a>
              </div>
            </div>
          </div>

          <div className="three-col-grid">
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
        </div>
      </section>
    </>
  )
}
