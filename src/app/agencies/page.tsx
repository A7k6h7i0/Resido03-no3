import PageHero from "@/components/shared/PageHero";
import AgencyGrid from "@/components/agencies/AgencyGrid";

export default function AgenciesPage() {
  return (
    <>
      <PageHero
        title="Real Estate Agencies"
        subtitle="Partner with trusted agencies across the country"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Agencies" },
        ]}
      />
      <section className="section-padding bg-section">
        <div className="container-resido">
          <AgencyGrid />
        </div>
      </section>
    </>
  );
}
