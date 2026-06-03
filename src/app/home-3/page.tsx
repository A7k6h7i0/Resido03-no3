import Image from "next/image";
import ExploreProperties from "@/components/home/ExploreProperties";
import FindByLocations from "@/components/home/FindByLocations";
import HowItWorks from "@/components/home/HowItWorks";
import Testimonials from "@/components/home/Testimonials";
import PricingPackages from "@/components/home/PricingPackages";
import CompareCTA from "@/components/home/CompareCTA";
import HeroSearchInline from "@/components/home/HeroSearchInline";
import { IMAGES } from "@/data/constants";

export default function HomeLayout3() {
  return (
    <>
      <section className="relative min-h-[500px] flex items-end pb-16">
        <Image src={IMAGES.hero} alt="Hero" fill priority className="object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="container-resido relative z-10 w-full">
          <h1 className="text-white text-[36px] md:text-[52px] font-bold mb-8 max-w-2xl">
            Find accessible homes to rent
          </h1>
          <HeroSearchInline />
        </div>
      </section>
      <FindByLocations />
      <ExploreProperties />
      <HowItWorks />
      <Testimonials />
      <PricingPackages />
      <CompareCTA />
    </>
  );
}
