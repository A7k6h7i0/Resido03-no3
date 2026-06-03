import Image from "next/image";
import { MapPin, Search } from "lucide-react";
import ExploreProperties from "@/components/home/ExploreProperties";
import FindByLocations from "@/components/home/FindByLocations";
import HowItWorks from "@/components/home/HowItWorks";
import Testimonials from "@/components/home/Testimonials";
import PricingPackages from "@/components/home/PricingPackages";
import CompareCTA from "@/components/home/CompareCTA";
import { CITIES, IMAGES, PROPERTY_TYPES } from "@/data/constants";

export default function HomeLayout2() {
  return (
    <>
      <section className="relative bg-primary py-20 md:py-28">
        <div className="absolute inset-0 opacity-20">
          <Image src={IMAGES.hero} alt="" fill className="object-cover" />
        </div>
        <div className="container-resido relative z-10 text-center">
          <h1 className="text-white text-[32px] md:text-[48px] font-bold mb-4">
            Find Your Dream Home Today
          </h1>
          <p className="text-white/80 max-w-xl mx-auto mb-10">
            Search thousands of listings with our advanced property finder
          </p>
          <form
            action="/listings"
            className="max-w-4xl mx-auto bg-white rounded-lg p-4 md:p-6 shadow-2xl flex flex-col md:flex-row gap-3"
          >
            <div className="flex-1 relative">
              <input
                type="text"
                name="s"
                placeholder="Search by keyword..."
                className="w-full border border-border rounded px-4 py-3 pr-10 text-sm focus:outline-none focus:border-primary"
              />
              <MapPin size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-primary" />
            </div>
            <select
              name="type"
              className="md:w-40 border border-border rounded px-3 py-3 text-sm focus:outline-none focus:border-primary bg-white"
              defaultValue=""
            >
              <option value="">All Types</option>
              {PROPERTY_TYPES.map((t) => (
                <option key={t} value={t.toLowerCase()}>
                  {t}
                </option>
              ))}
            </select>
            <select
              name="city"
              className="md:w-44 border border-border rounded px-3 py-3 text-sm focus:outline-none focus:border-primary bg-white"
              defaultValue=""
            >
              <option value="">All Cities</option>
              {CITIES.slice(0, 6).map((c) => (
                <option key={c} value={c.toLowerCase().replace(/\s+/g, "-")}>
                  {c}
                </option>
              ))}
            </select>
            <button type="submit" className="btn-theme px-8">
              <Search size={18} />
              Search
            </button>
          </form>
        </div>
      </section>
      <ExploreProperties />
      <HowItWorks />
      <FindByLocations />
      <Testimonials />
      <PricingPackages />
      <CompareCTA />
    </>
  );
}
