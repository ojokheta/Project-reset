import { HeroSection } from './_components/HeroSection'
import { AboutPurposeSections } from './_components/AboutPurposeSections'
import { HelpInvolveSections } from './_components/HelpInvolveSections'
import { ContactSection } from './_components/ContactSection'

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutPurposeSections />
      <HelpInvolveSections />
      <ContactSection />
    </>
  )
}
