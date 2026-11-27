import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { CtaBand } from '../components/CtaBand'
import { DiscoverSection } from '../components/DiscoverSection'
import { FeaturedSection } from '../components/FeaturedSection'
import { FeaturesSection } from '../components/FeaturesSection'
import { HeroSection } from '../components/HeroSection'
import { HowItWorksSection } from '../components/HowItWorksSection'
import { PreviewSection } from '../components/PreviewSection'

export default function LandingPage() {
  useDocumentTitle(null)

  return (
    <>
      <HeroSection />
      <PreviewSection />
      <FeaturedSection />
      <HowItWorksSection />
      <FeaturesSection />
      <DiscoverSection />
      <CtaBand />
    </>
  )
}
