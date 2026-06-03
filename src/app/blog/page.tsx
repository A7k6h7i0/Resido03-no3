import PageHero from "@/components/shared/PageHero";
import BlogGrid from "@/components/blog/BlogGrid";

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="Our Articles"
        subtitle="Latest news and insights from the real estate world"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Blog" },
        ]}
      />
      <BlogGrid />
    </>
  );
}
