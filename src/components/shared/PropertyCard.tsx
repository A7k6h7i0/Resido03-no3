"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bath, BedDouble, MapPin, Maximize2 } from "lucide-react";
import type { Property } from "@/data/properties";

type PropertyCardProps = {
  property: Property;
  index?: number;
};

export default function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="group bg-white rounded-[6px] overflow-hidden property-card-shadow border border-border/40"
    >
      <div className="relative h-[220px] overflow-hidden">
        <Link href={`/listings/${property.slug}`}>
          <Image
            src={property.image}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </Link>
        <span className="absolute top-4 left-4 bg-primary text-white text-xs font-semibold px-3 py-1 rounded-[3px] uppercase tracking-wide">
          {property.type}
        </span>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <Link
              href={`/listings/${property.slug}`}
              className="text-heading font-semibold text-[17px] hover:text-primary transition-colors line-clamp-1"
            >
              {property.title}
            </Link>
          </div>
          <h6 className="text-primary font-bold text-lg whitespace-nowrap">
            ${property.price.toLocaleString()}
          </h6>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-body text-sm border-t border-b border-border/60 py-3 mb-3">
          <span className="flex items-center gap-1.5">
            <BedDouble size={14} className="text-primary" />
            {property.beds} Beds
          </span>
          <span className="flex items-center gap-1.5">
            <Bath size={14} className="text-primary" />
            {property.baths} Baths
          </span>
          <span className="flex items-center gap-1.5">
            <Maximize2 size={14} className="text-primary" />
            {property.sqft} sqft
          </span>
        </div>

        <div className="flex items-center gap-2 text-body text-sm">
          <MapPin size={14} className="text-primary shrink-0" />
          <span className="line-clamp-1">{property.location}</span>
        </div>
      </div>
    </motion.article>
  );
}
