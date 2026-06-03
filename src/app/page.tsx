import HeroBanner from "@/components/home/HeroBanner";
import HowItWorks from "@/components/home/HowItWorks";
import ExploreProperties from "@/components/home/ExploreProperties";
import FindByLocations from "@/components/home/FindByLocations";
import Testimonials from "@/components/home/Testimonials";
import PricingPackages from "@/components/home/PricingPackages";
import CompareCTA from "@/components/home/CompareCTA";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <HowItWorks />
      <ExploreProperties />
      <FindByLocations />
      <Testimonials />
      <PricingPackages />
      <CompareCTA />
    </>
  );
}
