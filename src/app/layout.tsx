import type { Metadata } from 'next'
import './globals.css'
import { SiteHeader } from './_components/SiteHeader'
import { SiteFooter } from './_components/SiteFooter'
import { SimpleReveal } from './_components/SimpleReveal'

export const metadata: Metadata = {
  title: 'Project RESET | University of Ibadan — Addiction & Substance Abuse Prevention',
  description:
    'PROJECT RESET is a long-term, student-led movement for addiction and substance-abuse prevention, early support, advocacy, peer education, referral linkage and recovery-friendly communities — originating at the University of Ibadan in partnership with the CDCC, Student Affairs Division.',
  keywords:
    'Project RESET, University of Ibadan, substance abuse prevention, addiction support, CDCC, student mental health, peer support, Nigeria',
  icons: { icon: '/favicon.svg' },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Playfair+Display:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <SimpleReveal />
      </body>
    </html>
  )
}
