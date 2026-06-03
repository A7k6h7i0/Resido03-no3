import Link from "next/link";
import AnimatedSection from "@/components/shared/AnimatedSection";
import PropertyCard from "@/components/shared/PropertyCard";
import SectionHeading from "@/components/shared/SectionHeading";
import { properties } from "@/data/properties";

export default function ExploreProperties() {
  return (
    <section className="section-padding bg-section">
      <div className="container-resido">
        <AnimatedSection>
          <SectionHeading
            title="Explore Good places"
            subtitle="At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores"
          />
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property, index) => (
            <PropertyCard key={property.id} property={property} index={index} />
          ))}
        </div>

        <AnimatedSection className="text-center mt-12">
          <Link href="/listings" className="btn-theme">
            Browse More Properties
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
