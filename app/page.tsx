import { ApproachSection } from "@/components/approach-section";
import { CtaPanel } from "@/components/cta-panel";
import { Hero } from "@/components/hero";
import { HomeCapabilitiesSection } from "@/components/home-capabilities-section";
import { HomeIntro } from "@/components/home-intro";
import { IndustriesSection } from "@/components/industries-section";
import { SelectedWorkSection } from "@/components/selected-work-section";
import { TestimonialsCarousel } from "@/components/testimonials-carousel";
import { WhyKapicomSection } from "@/components/why-kapicom-section";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <HomeIntro />
      <HomeCapabilitiesSection />
      <IndustriesSection />
      <TestimonialsCarousel />
      <SelectedWorkSection />
      <ApproachSection />
      <WhyKapicomSection />
      <CtaPanel />
    </main>
  );
}
