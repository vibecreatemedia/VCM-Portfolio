import { HeroSection } from "@/components/HeroSection";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { TrustedBySection } from "@/components/TrustedBySection";
import { ServicesSection } from "@/components/ServicesSection";
import { AboutSection } from "@/components/AboutSection";
import { ProcessSection } from "@/components/ProcessSection";
import { InsightsSection } from "@/components/InsightsSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProjects />
      <ExpertiseSection />
      <TrustedBySection />
      <ServicesSection />
      <AboutSection />
      <ProcessSection />
      <InsightsSection />
      <FinalCtaSection />
    </>
  );
}
