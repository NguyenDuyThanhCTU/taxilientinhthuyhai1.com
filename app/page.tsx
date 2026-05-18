import HeroSection from "@/components/HeroSection";
import IntroductionSection from "@/components/IntroductionSection";
import PricingSection from "@/components/PricingSection";
import ServicesSection from "@/components/ServicesSection";
import TouristDestinationsSection from "@/components/TouristDestinationsSection";

export default function Home() {
  return (
    <>
      <HeroSection />

      <IntroductionSection />
      <ServicesSection />
      <PricingSection />
      <TouristDestinationsSection />
    </>
  );
}
