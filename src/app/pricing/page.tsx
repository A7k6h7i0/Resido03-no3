import PageHero from "@/components/shared/PageHero";
import PricingPackages from "@/components/home/PricingPackages";
import CompareCTA from "@/components/home/CompareCTA";

export default function PricingPage() {
  return (
    <>
      <PageHero
        title="Pricing Plans"
        subtitle="Choose the perfect package for your real estate business"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Pricing" },
        ]}
      />
      <PricingPackages />
      <CompareCTA />
    </>
  );
}
