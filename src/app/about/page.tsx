import type { Metadata } from 'next'
import { AboutView } from '../_components/AboutView'

export const metadata: Metadata = {
  title: 'About | Project RESET — University of Ibadan',
  description:
    'Learn how Project RESET works with the Career Development & Counselling Centre (CDCC), why RESET exists, and our safeguarding and ethics commitments.',
}

export default function AboutPage() {
  return <AboutView />
}
