"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

type LocationCardProps = {
  slug: string;
  name: string;
  count: number;
  image: string;
  index?: number;
};

export default function LocationCard({
  slug,
  name,
  count,
  image,
  index = 0,
}: LocationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group relative rounded-[6px] overflow-hidden h-[280px] property-card-shadow"
    >
      <Link href={`/locations?city=${slug}`} className="block h-full">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h4 className="text-white text-lg font-semibold mb-1 group-hover:text-primary-light transition-colors">
            {name}
          </h4>
          <p className="text-white/80 text-sm flex items-center gap-2">
            {count} {count === 1 ? "property" : "properties"}
            <ArrowRight
              size={14}
              className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
            />
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
