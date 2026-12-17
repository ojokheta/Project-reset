import type { Metadata } from 'next'
import { HelpView } from '../_components/HelpView'

export const metadata: Metadata = {
  title: 'Get Help (RESET Connect) | Project RESET — University of Ibadan',
  description:
    'Confidential, non-judgmental first contact and warm referral pathways to CDCC and University Health Services, plus straight answers to student FAQs.',
}

export default function HelpPage() {
  return <HelpView />
}
