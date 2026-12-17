import type { Metadata } from 'next'
import { InvolveView } from '../_components/InvolveView'

export const metadata: Metadata = {
  title: 'Get Involved & Training | Project RESET — University of Ibadan',
  description:
    'Volunteer structure, 10-module peer-advocate training curriculum, and campus prevention activations at the University of Ibadan.',
}

export default function InvolvePage() {
  return <InvolveView />
}
