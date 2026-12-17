import type { Metadata } from 'next'
import { PurposeView } from '../_components/PurposeView'

export const metadata: Metadata = {
  title: 'Purpose & Roadmap | Project RESET — University of Ibadan',
  description:
    'Explore Project RESET’s mission, vision, three core focus areas, five operating purposes, and the 2026–2030+ roadmap.',
}

export default function PurposePage() {
  return <PurposeView />
}
