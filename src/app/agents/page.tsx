import PageHero from "@/components/shared/PageHero";
import AgentGrid from "@/components/agents/AgentGrid";

export default function AgentsPage() {
  return (
    <>
      <PageHero
        title="Our Agents"
        subtitle="Meet our experienced real estate professionals"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Agents" },
        ]}
      />
      <section className="section-padding bg-section">
        <div className="container-resido">
          <AgentGrid />
        </div>
      </section>
    </>
  );
}
