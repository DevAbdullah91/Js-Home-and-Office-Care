import HeroSection from "@/components/HeroSection";
import OfficeShowcaseSection from "@/components/OfficeShowcaseSection";
import ServiceSection from "@/components/ServiceSection";
import InnovativeWorkspacesSection from "@/components/InnovativeWorkspacesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ExperienceStatsSection from "@/components/ExperienceStatsSection";
import CtaFooterSection from "@/components/CtaFooterSection";

export default function Home() {
  return (
    <main className="min-h-screen w-full">
      <HeroSection />
      <OfficeShowcaseSection />
      <ServiceSection />
      <InnovativeWorkspacesSection />
      <TestimonialsSection />
      <ExperienceStatsSection />
      <CtaFooterSection />
    </main>
  );
}
