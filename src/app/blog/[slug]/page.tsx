import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, User } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import { blogPosts } from "@/data/locations";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) notFound();

  return (
    <>
      <PageHero
        title={post.title}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
      />
      <article className="section-padding bg-white">
        <div className="container-resido max-w-3xl">
          <div className="flex items-center gap-4 text-body text-sm mb-6">
            <span className="flex items-center gap-1">
              <Calendar size={14} className="text-primary" />
              {post.date}
            </span>
            <span className="flex items-center gap-1">
              <User size={14} className="text-primary" />
              {post.author}
            </span>
          </div>
          <div className="relative h-[400px] rounded-lg overflow-hidden mb-8 property-card-shadow">
            <Image src={post.image} alt={post.title} fill className="object-cover" />
          </div>
          <div className="prose prose-lg max-w-none text-body leading-relaxed space-y-4">
            <p>{post.excerpt}</p>
            <p>
              At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium
              voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint
              occaecati cupiditate non provident.
            </p>
            <p>
              Similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum
              fuga. Et harum quidem rerum facilis est et expedita distinctio.
            </p>
          </div>
          <div className="mt-10 pt-8 border-t border-border">
            <Link href="/blog" className="text-primary font-semibold hover:underline">
              ← Back to Blog
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
