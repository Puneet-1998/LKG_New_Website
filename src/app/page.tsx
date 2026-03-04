import HeroSection from "@/components/sections/HeroSection";
import PartnersMarquee from "@/components/sections/PartnersMarquee";
import ServicesSection from "@/components/sections/ServicesSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import StatsSection from "@/components/sections/StatsSection";
import SecuritySection from "@/components/sections/SecuritySection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <PartnersMarquee />
      <ServicesSection />
      <FeaturesSection />
      <StatsSection />
      <SecuritySection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
