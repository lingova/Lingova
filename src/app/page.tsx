import HeroSection from '@/components/home/HeroSection'
import TrustSection from '@/components/home/TrustSection'
import AboutSection from '@/components/home/AboutSection'
import HowItWorksSection from '@/components/home/HowItWorksSection'
import CoursesSection from '@/components/home/CoursesSection'
import LiveClassesSection from '@/components/home/LiveClassesSection'
import WhyLingovaSection from '@/components/home/WhyLingovaSection'
import CustomPackageSection from '@/components/home/CustomPackageSection'
import TestimonialsSection from '@/components/home/TestimonialsSection'

import CommunitySection from '@/components/home/CommunitySection'

/**
 * Homepage
 * Main landing page for Lingova language school
 */
export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection />

      {/* Trust indicators - Universities (Moved up for credibility) */}
      <TrustSection />

      {/* Live Classes Feature */}
      <LiveClassesSection />

      {/* Pricing / Custom Package */}
      <CustomPackageSection />

      {/* About - We Are Lingova */}
      <AboutSection />

      {/* Courses Preview */}
      <CoursesSection />

      {/* Why Lingova */}
      <WhyLingovaSection />

      {/* How It Works */}
      <HowItWorksSection />

      {/* Testimonials - Student Stories */}
      <TestimonialsSection />


      {/* Community / Social Proof */}
      <CommunitySection />
    </>
  )
}
