import type { Metadata } from 'next'
import { ContactSection } from '../_components/ContactSection'

export const metadata: Metadata = {
  title: 'Contact | Project RESET — University of Ibadan',
  description:
    'Write privately to the Project RESET coordination desk for confidential first support, volunteering, or institutional partnerships.',
}

export default function ContactPage() {
  return <ContactSection />
}
