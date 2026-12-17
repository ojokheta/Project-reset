'use client'

import { useState, type FormEvent } from 'react'
import { PageHero } from './PageHero'

/** Formspree endpoint. Also the form's `action`, so submissions still work with JS off. */
const ENDPOINT = 'https://formspree.io/f/mjyylrvg'

export function ContactSection() {
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)

    setSending(true)
    setErrorMsg('')

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      })
      if (!response.ok) throw new Error(`Formspree responded ${response.status}`)
      setSent(true)
      form.reset()
    } catch {
      setErrorMsg(
        'Could not send right now. Please try again or reach us directly via WhatsApp.',
      )
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <PageHero
        badge="Private Coordination Desk"
        title="Write to Us. We Treat It as Private."
        description="For a confidential first conversation, volunteering interest, or institutional partnership. Messages are reviewed by the RESET coordination desk—never posted publicly, never shared onward."
        primaryCta={{ label: 'WhatsApp Desk →', href: 'https://wa.me/2347047027605' }}
        secondaryCta={{ label: 'Read Straight Answers (FAQ)', href: '/help#faq' }}
      />

      <section id="contact" className="contact-section" aria-label="Contact Project RESET">
        <div className="container">
          <div className="contact-grid">
            <div className="form-card">
              {sent ? (
                <div className="sent-box">
                  <h3>Thank you — your message is with the coordination desk.</h3>
                  <p style={{ color: 'var(--text)', marginBottom: '1.25rem' }}>
                    Someone from the RESET coordination desk will reply privately. If this is
                    urgent, please also use campus emergency channels or contact University Health
                    Services directly.
                  </p>
                  <button
                    type="button"
                    className="btn btn-green"
                    onClick={() => setSent(false)}
                  >
                    Write Another Message
                  </button>
                </div>
              ) : (
                <form action={ENDPOINT} method="POST" onSubmit={onSubmit}>
                  <input type="hidden" name="_subject" value="Project RESET - New Message" />
                  <input type="hidden" name="_captcha" value="false" />

                  <div className="form-row-2">
                    <div className="form-group">
                      <label htmlFor="contact-name" className="form-label">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        autoComplete="name"
                        placeholder="How should we address you?"
                        required
                        className="form-control"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-email" className="form-label">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        required
                        className="form-control"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-category" className="form-label">
                      I am
                    </label>
                    <select
                      id="contact-category"
                      name="category"
                      defaultValue="student"
                      className="form-control"
                    >
                      <option value="student">A student seeking support</option>
                      <option value="friend">A friend or peer</option>
                      <option value="volunteer">Interested in volunteering</option>
                      <option value="partner">An institutional partner</option>
                      <option value="press">Media or research enquiry</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message" className="form-label">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      placeholder="Share as much or as little as you want. You do not have to identify anyone."
                      required
                      className="form-control"
                    />
                  </div>

                  <p className="form-note">
                    🔒 Only what is necessary is collected, and it is handled through approved
                    systems. Do not include medical details you would not want recorded. In an
                    emergency, contact campus security or University Health Services directly.
                  </p>

                  {errorMsg ? (
                    <p
                      style={{
                        color: '#b91c1c',
                        fontSize: '0.88rem',
                        fontWeight: 700,
                        marginBottom: '1rem',
                      }}
                    >
                      {errorMsg}
                    </p>
                  ) : null}

                  <button type="submit" className="btn btn-lime" disabled={sending}>
                    {sending ? 'Sending Message...' : 'Send Secure Message →'}
                  </button>
                </form>
              )}
            </div>

            <aside className="location-card">
              <span className="section-tag">Campus Office &amp; Next Steps</span>
              <h2 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>
                What Happens Next
              </h2>

              <div className="address-box">
                <strong>Project RESET • Coordination Desk</strong>
                <br />
                Career Development &amp; Counselling Centre (CDCC),
                <br />
                Student Affairs Division, University of Ibadan, Nigeria.
              </div>

              <div className="transit-tips">
                <div className="tip-item">
                  <strong>✓ Private Review:</strong> Messages go to the RESET coordination desk—not
                  a public inbox.
                </div>
                <div className="tip-item">
                  <strong>✓ Trained Response:</strong> A trained volunteer or lead replies
                  directly—never auto-published or shared onward.
                </div>
                <div className="tip-item">
                  <strong>✓ Warm Referral:</strong> Where professional care is right, we introduce
                  you to CDCC or University Health Services.
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <a
                  href="https://wa.me/2347047027605"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-green"
                >
                  💬 WhatsApp Desk
                </a>
                <a
                  href="https://www.instagram.com/1projectreset?psln=MXhtMGV5Y2gxY2M2eQ=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-green"
                >
                  Instagram
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
