import { HeroSection } from "@/components/landing/hero-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { TestimonialsSection } from "@/components/landing/testimonials-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { FaqSection } from "@/components/landing/faq-section";
import { CtaSection } from "@/components/landing/cta-section";

export const metadata = {
  title: "mockyone - 3D Adaptive AI Mock Interview Platform",
  description:
    "Master technical, behavioral, and system design interviews with a lifelike 3D AI interviewer, real-time voice feedback, code sandboxes, and granular diagnostics.",
};

export default function Home() {
  return (
    <div className="flex flex-col relative w-full overflow-hidden">
      {/* 1. Hero with 3D Avatar */}
      <HeroSection />

      {/* 2. Interactive Scroll Storytelling */}
      <HowItWorksSection />

      {/* 3. Core Architectural Capabilities */}
      <FeaturesSection />

      {/* 4. Testimonials & Verified Outcomes */}
      <TestimonialsSection />

      {/* 5. Transparent Pricing & Monetization */}
      <PricingSection />

      {/* 6. FAQ Accordion */}
      <FaqSection />

      {/* 7. Conversion CTA Banner */}
      <CtaSection />
    </div>
  );
}
