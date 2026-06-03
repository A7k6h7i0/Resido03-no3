import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Bath,
  BedDouble,
  Check,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  Share2,
} from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import PropertyCard from "@/components/shared/PropertyCard";
import { getAgentBySlug } from "@/data/agents";
import { getPropertyBySlug, properties } from "@/data/properties";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function PropertyDetailPage({ params }: Props) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) notFound();

  const agent = getAgentBySlug(property.agentId);
  const related = properties.filter((p) => p.id !== property.id).slice(0, 3);

  return (
    <>
      <PageHero
        title={property.title}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Listings", href: "/listings" },
          { label: property.title },
        ]}
      />

      <section className="section-padding bg-white">
        <div className="container-resido">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <div className="relative h-[400px] md:h-[480px] rounded-lg overflow-hidden mb-6 property-card-shadow">
                <Image
                  src={property.image}
                  alt={property.title}
                  fill
                  className="object-cover"
                  priority
                />
                <span className="absolute top-4 left-4 bg-primary text-white text-xs font-semibold px-3 py-1 rounded uppercase">
                  {property.type}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <h2 className="text-heading text-2xl font-semibold">{property.title}</h2>
                <p className="text-primary text-2xl font-bold">
                  ${property.price.toLocaleString()}
                </p>
              </div>

              <div className="flex flex-wrap gap-6 text-body border-y border-border py-4 mb-8">
                <span className="flex items-center gap-2">
                  <BedDouble size={18} className="text-primary" />
                  {property.beds} Beds
                </span>
                <span className="flex items-center gap-2">
                  <Bath size={18} className="text-primary" />
                  {property.baths} Baths
                </span>
                <span className="flex items-center gap-2">
                  <Maximize2 size={18} className="text-primary" />
                  {property.sqft} sqft
                </span>
                <span className="flex items-center gap-2">
                  <MapPin size={18} className="text-primary" />
                  {property.location}
                </span>
              </div>

              <div className="mb-8">
                <h3 className="text-heading text-xl font-semibold mb-4">Description</h3>
                <p className="text-body leading-relaxed">{property.description}</p>
              </div>

              <div>
                <h3 className="text-heading text-xl font-semibold mb-4">Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {property.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-2 text-body text-sm bg-section px-4 py-3 rounded"
                    >
                      <Check size={16} className="text-primary shrink-0" />
                      {amenity}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {agent && (
                <div className="bg-white border border-border rounded-lg p-6 property-card-shadow sticky top-24">
                  <h3 className="text-heading font-semibold text-lg mb-4">Contact Agent</h3>
                  <div className="flex items-center gap-4 mb-5">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden">
                      <Image src={agent.image} alt={agent.name} fill className="object-cover" />
                    </div>
                    <div>
                      <Link
                        href={`/agents/${agent.slug}`}
                        className="text-heading font-semibold hover:text-primary transition-colors"
                      >
                        {agent.name}
                      </Link>
                      <p className="text-body text-sm">{agent.role}</p>
                    </div>
                  </div>
                  <div className="space-y-3 text-sm text-body mb-5">
                    <p className="flex items-center gap-2">
                      <Phone size={16} className="text-primary" />
                      {agent.phone}
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail size={16} className="text-primary" />
                      {agent.email}
                    </p>
                  </div>
                  <button type="button" className="btn-theme w-full mb-3">
                    Send Message
                  </button>
                  <button
                    type="button"
                    className="btn-outline w-full flex items-center justify-center gap-2"
                  >
                    <Share2 size={16} />
                    Share Property
                  </button>
                </div>
              )}

              <div className="bg-primary-light rounded-lg p-6">
                <h4 className="text-heading font-semibold mb-2">Schedule a Tour</h4>
                <p className="text-body text-sm mb-4">
                  Book a private viewing at your convenience.
                </p>
                <Link href="/contact" className="btn-theme w-full text-center block">
                  Book Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-section">
        <div className="container-resido">
          <h2 className="text-heading text-2xl font-semibold text-center mb-10">
            Related Properties
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((p, i) => (
              <PropertyCard key={p.id} property={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
