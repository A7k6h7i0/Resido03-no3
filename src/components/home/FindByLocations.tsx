import Link from "next/link";
import AnimatedSection from "@/components/shared/AnimatedSection";
import LocationCard from "@/components/shared/LocationCard";
import SectionHeading from "@/components/shared/SectionHeading";
import { locations } from "@/data/locations";

export default function FindByLocations() {
  return (
    <section className="section-padding bg-white">
      <div className="container-resido">
        <AnimatedSection>
          <SectionHeading
            title="Find By Locations"
            subtitle="At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores"
          />
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map((location, index) => (
            <LocationCard key={location.slug} {...location} index={index} />
          ))}
        </div>

        <AnimatedSection className="text-center mt-12">
          <Link href="/locations" className="btn-outline">
            Browse More Locations
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
