import Link from 'next/link'

export function PageHero({
  badge,
  title,
  description,
  primaryCta,
  secondaryCta,
}: {
  badge: string
  title: string
  description: string
  primaryCta?: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="page-hero-inner">
          <span className="hero-badge">{badge}</span>
          <h1>{title}</h1>
          <p>{description}</p>
          {(primaryCta || secondaryCta) && (
            <div className="page-hero-actions">
              {primaryCta ? (
                <Link href={primaryCta.href} className="btn btn-lime">
                  {primaryCta.label}
                </Link>
              ) : null}
              {secondaryCta ? (
                <Link href={secondaryCta.href} className="btn btn-outline-light">
                  {secondaryCta.label}
                </Link>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
