"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bath, BedDouble, MapPin, Maximize2 } from "lucide-react";
import type { Property } from "@/data/properties";

type PropertyListItemProps = {
  property: Property;
  index?: number;
};

export default function PropertyListItem({ property, index = 0 }: PropertyListItemProps) {
  return (
    <motion.article
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group bg-white rounded-lg overflow-hidden property-card-shadow border border-border/40 flex flex-col md:flex-row"
    >
      <div className="relative md:w-[340px] h-[220px] md:h-auto shrink-0 overflow-hidden">
        <Link href={`/listings/${property.slug}`}>
          <Image
            src={property.image}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="340px"
          />
        </Link>
        <span className="absolute top-4 left-4 bg-primary text-white text-xs font-semibold px-3 py-1 rounded uppercase">
          {property.type}
        </span>
      </div>
      <div className="p-6 flex flex-col justify-center flex-1">
        <div className="flex items-start justify-between gap-4 mb-3">
          <Link
            href={`/listings/${property.slug}`}
            className="text-heading font-semibold text-xl hover:text-primary transition-colors"
          >
            {property.title}
          </Link>
          <span className="text-primary font-bold text-xl">${property.price.toLocaleString()}</span>
        </div>
        <div className="flex flex-wrap gap-5 text-body text-sm mb-4">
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
        <p className="text-body text-sm line-clamp-2 mb-4">{property.description}</p>
        <div className="flex items-center gap-2 text-body text-sm">
          <MapPin size={14} className="text-primary" />
          {property.location}
        </div>
      </div>
    </motion.article>
  );
}
