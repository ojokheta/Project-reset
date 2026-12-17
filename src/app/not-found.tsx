import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="home-hero" style={{ padding: '6rem 0', textAlign: 'center' }}>
      <div className="container" style={{ maxWidth: '680px' }}>
        <span className="hero-badge">404 • Page Not Found</span>
        <h1 className="hero-title">We Could Not Find That Page</h1>
        <p className="hero-caption">
          The link you followed may have moved. You can return to the Project RESET home portal
          below or reach our coordination desk directly.
        </p>
        <div className="hero-actions">
          <Link href="/" className="btn btn-lime">
            Return to Home Page →
          </Link>
          <Link href="/#contact" className="btn btn-outline-green">
            Contact Coordination Desk
          </Link>
        </div>
      </div>
    </section>
  )
}
