'use client'

import Link from 'next/link'
import { useState } from 'react'
import { PageHero } from './PageHero'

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

export function HelpView() {
  const [activeTab, setActiveTab] = useState<TabKey>('how')
  const [openFaq, setOpenFaq] = useState<number>(0)

  const currentTab = HELP_TABS[activeTab]

  return (
    <>
      <PageHero
        badge="Confidential Pathways • RESET Connect"
        title="Ask for Help Without Being Defined by It"
        description="RESET is not a clinic. We make the first step smaller: a private conversation with a trained student peer and a clear, warm path to approved professional care."
        primaryCta={{ label: 'Reach the RESET Desk →', href: '/contact' }}
        secondaryCta={{ label: 'How RESET Works', href: '/about' }}
      />

      <section className="help-section" aria-label="RESET Connect and FAQs">
        <div className="container">
          <div className="desk-console">
            <div className="console-badge">
              <span className="console-dot" aria-hidden="true" />
              RESET CONNECT • CONFIDENTIAL FIRST-CONTACT DESK
            </div>
            <div className="console-content">
              <div className="console-text">
                <h3>You Do Not Have to Have the Right Words</h3>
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
                <Link href="/contact" className="btn btn-lime">
                  Send a Private Message →
                </Link>
                <a href="#faq" className="btn btn-outline-light">
                  Read Straight Answers (FAQ)
                </a>
              </div>
            </div>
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
            <Link href="/contact" className="btn btn-lime">
              Reach Coordination Desk →
            </Link>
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
    </>
  )
}
