import type { Metadata } from 'next'
import { Hero } from '@/components/sections/Hero'
import { TrustSection } from '@/components/sections/TrustSection'
import { FeaturesSection } from '@/components/sections/FeaturesSection'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { BenefitsSection } from '@/components/sections/BenefitsSection'
import { AppPreview } from '@/components/sections/AppPreview'
import { PricingPreview } from '@/components/sections/PricingPreview'
import { CTASection } from '@/components/sections/CTASection'

export const metadata: Metadata = {
  title: 'DashMateAI — Drive Smarter. Earn More. Stress Less.',
  description:
    'Turn your car into a smart, money-saving machine. OBDII device + AI app for Uber drivers, delivery drivers, and everyday car owners.',
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustSection />
      <FeaturesSection />
      <HowItWorks />
      <BenefitsSection />
      <AppPreview />
      <PricingPreview />
      <CTASection />
    </>
  )
}
