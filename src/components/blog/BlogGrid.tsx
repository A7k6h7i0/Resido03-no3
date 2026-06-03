"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, User } from "lucide-react";
import { blogPosts } from "@/data/locations";

export default function BlogGrid() {
  return (
    <section className="section-padding bg-section">
      <div className="container-resido">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-lg overflow-hidden property-card-shadow border border-border/40 group"
            >
              <div className="relative h-[220px] overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-body text-xs mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} className="text-primary" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <User size={12} className="text-primary" />
                    {post.author}
                  </span>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-heading font-semibold text-lg hover:text-primary transition-colors line-clamp-2 mb-3 block"
                >
                  {post.title}
                </Link>
                <p className="text-body text-sm line-clamp-3">{post.excerpt}</p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-block text-primary font-semibold text-sm mt-4 hover:underline"
                >
                  Read More →
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
