import Link from 'next/link'
import { PageHero } from './PageHero'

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

const CAMPUS_CAMPAIGNS = [
  'Campus Drug Awareness March',
  'RESET Week',
  'Faculty & Hall Awareness Visits',
  'Peer-Led Discussion Circles',
  'Recovery & Resilience Storytelling',
  'Mental Wellness Workshops',
  'Exam-Period Prevention Campaigns',
  'International Awareness-Day Activations',
]

export function InvolveView() {
  return (
    <>
      <PageHero
        badge="Volunteer Arm • CDCC Oversight"
        title="Be Someone Others Can Actually Talk To"
        description="RESET trains responsible peer advocates to identify concerns, listen safely, and refer appropriately—always under CDCC-approved protocols, clear boundaries, and supervision."
        primaryCta={{ label: 'Apply to Volunteer →', href: '/contact' }}
        secondaryCta={{ label: 'See Support Pathways', href: '/help' }}
      />

      <section className="involve-section" aria-label="Volunteer Structure and Training Curriculum">
        <div className="container">
          <h2 className="sub-block-title">Volunteer Structure (8 Supervised Roles)</h2>
          <p className="sub-block-lead">
            Every role operates inside clear accountability, supervision, and safeguarding protocols.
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

          <h2 className="sub-block-title">Volunteer Training Curriculum (10 Required Modules)</h2>
          <p className="sub-block-lead">
            Core orientation and training completed before any peer-support activity begins.
          </p>
          <div
            className="table-wrapper"
            tabIndex={0}
            role="region"
            aria-label="Volunteer Training Curriculum Table"
            style={{ marginBottom: '3.5rem' }}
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

          <h2 className="sub-block-title">Campus Calendar &amp; Activations</h2>
          <p className="sub-block-lead">
            The outreach activities and peer-led spaces volunteers help deliver across UI.
          </p>
          <div className="roles-grid" style={{ marginBottom: '2.5rem' }}>
            {CAMPUS_CAMPAIGNS.map((item, i) => (
              <article key={item} className="role-card">
                <span className="role-badge">Activity {String(i + 1).padStart(2, '0')}</span>
                <h3>{item}</h3>
              </article>
            ))}
          </div>

          <div className="emergency-banner" style={{ marginBottom: 0 }}>
            <div>
              <h3>Ready to Join the Founding Cohort?</h3>
              <p>
                Write to the coordination desk and select “Interested in volunteering” to receive
                orientation dates and CDCC onboarding information.
              </p>
            </div>
            <Link href="/contact" className="btn btn-lime">
              Apply to Volunteer →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
