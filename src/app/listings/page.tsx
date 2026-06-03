import PageHero from "@/components/shared/PageHero";
import PropertyCard from "@/components/shared/PropertyCard";
import PropertyListItem from "@/components/shared/PropertyListItem";
import { properties } from "@/data/properties";
import ListingsClient from "./ListingsClient";

type Props = {
  searchParams: Promise<{ view?: string; type?: string; city?: string; s?: string }>;
};

export default async function ListingsPage({ searchParams }: Props) {
  const params = await searchParams;
  let filtered = [...properties];

  if (params.type) {
    filtered = filtered.filter((p) =>
      p.title.toLowerCase().includes(params.type!.toLowerCase()),
    );
  }
  if (params.city) {
    filtered = filtered.filter((p) =>
      p.city.toLowerCase().includes(params.city!.replace(/-/g, " ").toLowerCase()),
    );
  }
  if (params.s) {
    filtered = filtered.filter((p) =>
      p.title.toLowerCase().includes(params.s!.toLowerCase()),
    );
  }

  const isListView = params.view === "list";

  return (
    <>
      <PageHero
        title="Property Listings"
        subtitle="Browse our collection of premium properties"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Listings" },
        ]}
      />
      <section className="section-padding bg-section">
        <div className="container-resido">
          <ListingsClient view={params.view} count={filtered.length} />

          {isListView ? (
            <div className="space-y-6">
              {filtered.map((property, index) => (
                <PropertyListItem key={property.id} property={property} index={index} />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((property, index) => (
                <PropertyCard key={property.id} property={property} index={index} />
              ))}
            </div>
          )}

          {filtered.length === 0 && (
            <p className="text-center text-body py-12">No properties found matching your criteria.</p>
          )}
        </div>
      </section>
    </>
  );
}
