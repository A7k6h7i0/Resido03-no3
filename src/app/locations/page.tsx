import PageHero from "@/components/shared/PageHero";
import LocationCard from "@/components/shared/LocationCard";
import SectionHeading from "@/components/shared/SectionHeading";
import { locations } from "@/data/locations";

type Props = {
  searchParams: Promise<{ city?: string }>;
};

export default async function LocationsPage({ searchParams }: Props) {
  const params = await searchParams;
  const filtered = params.city
    ? locations.filter((l) => l.slug === params.city)
    : locations;

  return (
    <>
      <PageHero
        title={params.city ? filtered[0]?.name ?? "Locations" : "Find By Locations"}
        subtitle="Explore properties in cities across the country"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Locations" },
        ]}
      />
      <section className="section-padding bg-section">
        <div className="container-resido">
          {!params.city && (
            <SectionHeading
              title="Popular Destinations"
              subtitle="At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores"
            />
          )}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((location, index) => (
              <LocationCard key={location.slug} {...location} index={index} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
