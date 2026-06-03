import PageHero from "@/components/shared/PageHero";
import CompareTable from "@/components/compare/CompareTable";

export default function ComparePage() {
  return (
    <>
      <PageHero
        title="Compare Listings"
        subtitle="Compare properties side by side to find your perfect match"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Compare" },
        ]}
      />
      <CompareTable />
    </>
  );
}
