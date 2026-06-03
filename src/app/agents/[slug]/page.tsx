import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Globe, Link2, Mail, Phone, Share2 } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import PropertyCard from "@/components/shared/PropertyCard";
import { getAgentBySlug } from "@/data/agents";
import { properties } from "@/data/properties";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function AgentDetailPage({ params }: Props) {
  const { slug } = await params;
  const agent = getAgentBySlug(slug);

  if (!agent) notFound();

  const agentProperties = properties.filter((p) => p.agentId === agent.slug);

  return (
    <>
      <PageHero
        title={agent.name}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Agents", href: "/agents" },
          { label: agent.name },
        ]}
      />
      <section className="section-padding bg-white">
        <div className="container-resido">
          <div className="grid lg:grid-cols-3 gap-10 mb-16">
            <div className="lg:col-span-1">
              <div className="relative h-[400px] rounded-lg overflow-hidden property-card-shadow mb-6">
                <Image src={agent.image} alt={agent.name} fill className="object-cover" />
              </div>
              <div className="flex items-center justify-center gap-3">
                {[Share2, Globe, Link2].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
            <div className="lg:col-span-2">
              <h2 className="text-heading text-2xl font-semibold mb-2">{agent.name}</h2>
              <p className="text-primary font-medium mb-6">{agent.role}</p>
              <p className="text-body leading-relaxed mb-8">{agent.bio}</p>
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-3 bg-section p-4 rounded-lg">
                  <Phone size={20} className="text-primary" />
                  <div>
                    <p className="text-body text-xs">Phone</p>
                    <p className="text-heading font-medium">{agent.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-section p-4 rounded-lg">
                  <Mail size={20} className="text-primary" />
                  <div>
                    <p className="text-body text-xs">Email</p>
                    <p className="text-heading font-medium">{agent.email}</p>
                  </div>
                </div>
              </div>
              <p className="text-body">
                <span className="text-heading font-semibold">{agent.properties}</span> active
                property listings
              </p>
            </div>
          </div>

          {agentProperties.length > 0 && (
            <>
              <h3 className="text-heading text-xl font-semibold mb-8">Agent Listings</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {agentProperties.map((p, i) => (
                  <PropertyCard key={p.id} property={p} index={i} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
