'use client'

import { useState } from 'react'

type TabKey = 'how' | 'expect' | 'pathways'

const HELP_TABS: Record<
  TabKey,
  {
    label: string
    items: { num: string; title: string; lead: string; body: string }[]
  }
> = {
  how: {
    label: 'How RESET Connect Works',
    items: [
      {
        num: 'Step 01',
        title: 'Reach Out Safely',
        lead: 'Your choice of entry point.',
        body: 'Connect via QR posters on campus, online forms, the anonymous question box, WhatsApp/social channels, or a trained peer volunteer.',
      },
      {
        num: 'Step 02',
        title: 'A Peer Listens First',
        lead: 'Private, non-judgmental support.',
        body: 'A trained student advocate listens within CDCC-approved boundaries—no diagnosis, no lecture, and no pressure.',
      },
      {
        num: 'Step 03',
        title: 'Choose the Next Step',
        lead: 'Warm, supported referral.',
        body: 'When professional care is helpful, we make a direct introduction to CDCC, University Health Services, or approved pathways.',
      },
    ],
  },
  expect: {
    label: 'What to Expect',
    items: [
      {
        num: 'Promise 01',
        title: 'Confidential by Design',
        lead: 'Privacy-first handling.',
        body: 'Only necessary information is collected and handled through approved systems; safeguarding limits are explained clearly upfront.',
      },
      {
        num: 'Promise 02',
        title: 'Clear Role Limits',
        lead: 'Bridge, not a clinic.',
        body: 'Peer volunteers listen and refer safely; emergencies and high-risk situations are escalated immediately to qualified professionals.',
      },
      {
        num: 'Promise 03',
        title: 'Always Voluntary',
        lead: 'You remain in control.',
        body: 'Share only what you feel comfortable sharing. Engagement is respectful, student-led, and completely non-punitive.',
      },
    ],
  },
  pathways: {
    label: 'Approved Care Pathways',
    items: [
      {
        num: 'Pathway 01',
        title: 'CDCC Counselling',
        lead: 'Student Affairs Division, UI.',
        body: 'Confidential psychological, academic, and personal counselling provided by qualified professionals at the Career Development & Counselling Centre.',
      },
      {
        num: 'Pathway 02',
        title: 'University Health Services',
        lead: 'Medical & specialist care.',
        body: 'Campus medical support and routes to appropriate clinical or specialist care whenever physical or mental wellbeing needs clinical attention.',
      },
      {
        num: 'Pathway 03',
        title: 'Recovery-Friendly Community',
        lead: 'Peer encouragement & routines.',
        body: 'Student-led connection, healthier coping routines, and ongoing peer encouragement alongside professional care.',
      },
    ],
  },
}

const FAQS: [string, string][] = [
  [
    'Is RESET confidential?',
    'Yes. Conversations are handled privately. Safeguarding limits—where escalation to qualified professionals is required—are explained upfront before you share anything.',
  ],
  [
    'Do I need to have a "serious" problem to reach out?',
    'No. You can reach out with a question, a concern about a friend, or simply to understand your options. RESET makes the first step smaller.',
  ],
  [
    'Is this an emergency or clinical service?',
    'No. Peer volunteers listen and refer; they do not diagnose or provide clinical treatment. In immediate danger, contact campus security or local emergency services first.',
  ],
  [
    'What substances does RESET cover?',
    'All substance-related concerns—including misuse of prescription medicines, nicotine vaping, shisha, synthetic cannabinoids, alcohol, and illicit psychoactive substances, as well as issues linked to academic pressure, insomnia, and self-medication.',
  ],
  [
    'Will I face sanctions if I reach out?',
    'RESET is a student-led support and prevention movement, not a disciplinary body. Our purpose is to help, not to report or punish. Speak to us confidentially.',
  ],
]

const VOLUNTEER_ROLES = [
  {
    code: 'Role 01 • Frontline',
    title: 'Peer Volunteers',
    body: 'Campus awareness, listening within scope, and safe referral under CDCC oversight.',
  },
  {
    code: 'Role 02 • Supervision',
    title: 'Peer Support Lead',
    body: 'Volunteer supervision, referral protocols, and coordination with professional oversight.',
  },
  {
    code: 'Role 03 • Delivery',
    title: 'Programme & Operations Lead',
    body: 'Scheduling and logistics for campus activations, talks, workshops, and campaigns.',
  },
  {
    code: 'Role 04 • Strategy',
    title: 'Movement / Project Lead',
    body: 'Overall movement strategy, institutional partnerships, and accountability.',
  },
  {
    code: 'Role 05 • Evidence',
    title: 'Research & Impact Lead',
    body: 'Ethical data collection, evaluation, impact reporting, and needs assessments.',
  },
  {
    code: 'Role 06 • Outreach',
    title: 'Communications & Media Lead',
    body: 'Prevention campaigns, educational content, and dignity-first public messaging.',
  },
  {
    code: 'Role 07 • Alliances',
    title: 'Partnerships Lead',
    body: 'University units, NGO, health-professional, and community relationships.',
  },
  {
    code: 'Role 08 • Campus',
    title: 'Faculty / Hall Coordinators',
    body: 'Local student mobilisation across halls of residence and academic faculties.',
  },
]

const CURRICULUM_MODULES = [
  {
    num: '01',
    title: 'Substance use & addiction basics',
    focus: 'Understand use, misuse, dependence—and how to talk without stigma.',
    category: 'Core Module',
  },
  {
    num: '02',
    title: 'Active listening & safe response',
    focus: 'Listen empathetically, respond without judgment, and stay within scope.',
    category: 'Core Module',
  },
  {
    num: '03',
    title: 'Confidentiality, referral & escalation',
    focus: 'Consent, safeguarding limits, and clear pathways to CDCC/UHS/professionals.',
    category: 'Safeguarding',
  },
  {
    num: '04',
    title: 'Risk recognition',
    focus: 'Identify warning indicators early and respond calmly and safely.',
    category: 'Safeguarding',
  },
  {
    num: '05',
    title: 'Stigma, language & ethics',
    focus: 'Health-centred, dignity-first advocacy that respects every student.',
    category: 'Core Module',
  },
  {
    num: '06',
    title: 'Digital safety & privacy',
    focus: 'Anonymous engagement practices and strict digital privacy boundaries.',
    category: 'Safeguarding',
  },
  {
    num: '07',
    title: 'Campaigns & public speaking',
    focus: 'Plan and deliver prevention activations responsibly across campus.',
    category: 'Operations',
  },
  {
    num: '08',
    title: 'Documentation & reporting',
    focus: 'Record only what is necessary and escalate incidents under protocol.',
    category: 'Safeguarding',
  },
  {
    num: '09',
    title: 'Self-care & burnout prevention',
    focus: 'Personal wellbeing habits and ongoing supervision support.',
    category: 'Wellbeing',
  },
  {
    num: '10',
    title: 'Volunteer wellbeing off-ramps',
    focus: 'Clear, supportive steps to pause or step back safely when needed.',
    category: 'Wellbeing',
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

export function HelpInvolveSections() {
  const [activeTab, setActiveTab] = useState<TabKey>('how')
  const [openFaq, setOpenFaq] = useState<number>(0)

  const currentTab = HELP_TABS[activeTab]

  return (
    <>
      {/* Get Help Section */}
      <section id="get-help" className="help-section" aria-label="Get Help and FAQs">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Confidential Pathways • RESET Connect</span>
            <h2 className="section-title">Ask for Help Without Being Defined by It</h2>
            <p className="section-subtext">
              RESET is not a clinic. We offer a private first conversation with a trained peer and
              a clear, warm path to approved professional care.
            </p>
          </div>

          <div className="help-tabs-box">
            <div className="help-tabs" role="tablist" aria-label="Support pathway details">
              {(Object.keys(HELP_TABS) as TabKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === key}
                  className={`help-tab-btn${activeTab === key ? ' active' : ''}`}
                  onClick={() => setActiveTab(key)}
                >
                  {HELP_TABS[key].label}
                </button>
              ))}
            </div>

            <div className="three-col-grid" role="tabpanel">
              {currentTab.items.map((item) => (
                <article key={item.title} className="classic-card">
                  <span className="classic-card-num">{item.num}</span>
                  <h3>{item.title}</h3>
                  <p style={{ fontWeight: 700, color: 'var(--brand-deep)', marginBottom: '0.35rem' }}>
                    {item.lead}
                  </p>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="emergency-banner" role="note">
            <div>
              <h3>If Someone Is in Immediate Danger</h3>
              <p>
                Contact campus security or local emergency services first. Project RESET is a
                prevention and peer-support movement, not an emergency or clinical response service.
              </p>
            </div>
            <a href="#contact" className="btn btn-lime">
              Reach Coordination Desk →
            </a>
          </div>

          <div id="faq" className="faq-box">
            <div className="section-header" style={{ marginBottom: '1.75rem' }}>
              <span className="section-tag">Frequently Asked Questions</span>
              <h2 className="section-title">Questions Deserve Straight Answers</h2>
            </div>

            <div className="faq-list">
              {FAQS.map(([question, answer], idx) => {
                const isOpen = openFaq === idx
                return (
                  <article key={question} className="faq-item">
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{question}</span>
                      <span className="faq-icon" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && <p className="faq-answer">{answer}</p>}
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Get Involved Section */}
      <section id="get-involved" className="involve-section" aria-label="Get Involved and Training">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Volunteer Arm • CDCC Oversight</span>
            <h2 className="section-title">Be Someone Others Can Talk To</h2>
            <p className="section-subtext">
              Trained peer advocates listen within scope and refer safely—always under
              CDCC-approved protocols, clear boundaries, and supervision.
            </p>
          </div>

          <h3 className="sub-block-title">Volunteer Structure (8 Supervised Roles)</h3>
          <p className="sub-block-lead">
            Every role operates inside clear accountability and safeguarding protocols.
          </p>
          <div className="roles-grid">
            {VOLUNTEER_ROLES.map((role) => (
              <article key={role.title} className="role-card">
                <span className="role-badge">{role.code}</span>
                <h3>{role.title}</h3>
                <p>{role.body}</p>
              </article>
            ))}
          </div>

          <h3 className="sub-block-title">Volunteer Training Curriculum (10 Required Modules)</h3>
          <p className="sub-block-lead">
            Core orientation and training completed before any peer-support activity begins.
          </p>
          <div
            className="table-wrapper"
            tabIndex={0}
            role="region"
            aria-label="Volunteer Training Curriculum Table"
          >
            <table className="classic-table">
              <thead>
                <tr>
                  <th style={{ width: '90px' }}>Module</th>
                  <th style={{ width: '280px' }}>Topic</th>
                  <th>Core Focus</th>
                  <th style={{ width: '140px' }}>Category</th>
                </tr>
              </thead>
              <tbody>
                {CURRICULUM_MODULES.map((mod) => (
                  <tr key={mod.num}>
                    <td>
                      <strong>#{mod.num}</strong>
                    </td>
                    <td>
                      <strong>{mod.title}</strong>
                    </td>
                    <td>{mod.focus}</td>
                    <td>
                      <span
                        className={`table-badge${
                          mod.category === 'Safeguarding' ? ' safeguarding' : ''
                        }`}
                      >
                        {mod.category}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Dark Highlight Band: 2026 Action Plan & 5-Year Roadmap */}
      <section id="roadmap" className="roadmap-section" aria-label="2026 Action Plan and Five-Year Roadmap">
        <div className="container">
          <div className="roadmap-header">
            <span className="hero-badge" style={{ background: 'rgba(163, 230, 53, 0.16)', color: 'var(--brand-lime)', borderColor: 'var(--brand-lime)' }}>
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
