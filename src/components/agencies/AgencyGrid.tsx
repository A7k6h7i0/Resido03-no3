"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Building2, MapPin, Users } from "lucide-react";
import { agencies } from "@/data/agents";

export default function AgencyGrid() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {agencies.map((agency, index) => (
        <motion.div
          key={agency.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ y: -6 }}
          className="bg-white rounded-lg overflow-hidden property-card-shadow border border-border/40"
        >
          <div className="relative h-[200px]">
            <Image src={agency.image} alt={agency.name} fill className="object-cover" />
          </div>
          <div className="p-6">
            <h3 className="text-heading font-semibold text-lg mb-2">{agency.name}</h3>
            <p className="flex items-center gap-2 text-body text-sm mb-4">
              <MapPin size={14} className="text-primary" />
              {agency.location}
            </p>
            <p className="text-body text-sm leading-relaxed mb-5">{agency.description}</p>
            <div className="flex items-center gap-6 text-sm text-body border-t border-border pt-4">
              <span className="flex items-center gap-1.5">
                <Users size={14} className="text-primary" />
                {agency.agents} Agents
              </span>
              <span className="flex items-center gap-1.5">
                <Building2 size={14} className="text-primary" />
                {agency.properties} Properties
              </span>
            </div>
            <Link href="/agencies" className="btn-theme w-full text-center mt-5 block">
              View Agency
            </Link>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
