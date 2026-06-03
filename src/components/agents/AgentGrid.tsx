"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Building2, Mail, Phone } from "lucide-react";
import { agents } from "@/data/agents";

export default function AgentGrid() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {agents.map((agent, index) => (
        <motion.div
          key={agent.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ y: -8 }}
          className="bg-white rounded-lg overflow-hidden property-card-shadow border border-border/40 text-center group"
        >
          <div className="relative h-[280px] overflow-hidden">
            <Image
              src={agent.image}
              alt={agent.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6 gap-3">
              <a
                href={`mailto:${agent.email}`}
                className="w-9 h-9 rounded-full bg-white flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
              >
                <Mail size={16} />
              </a>
              <a
                href={`tel:${agent.phone}`}
                className="w-9 h-9 rounded-full bg-white flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
              >
                <Phone size={16} />
              </a>
            </div>
          </div>
          <div className="p-5">
            <Link
              href={`/agents/${agent.slug}`}
              className="text-heading font-semibold text-lg hover:text-primary transition-colors"
            >
              {agent.name}
            </Link>
            <p className="text-body text-sm mt-1">{agent.role}</p>
            <p className="flex items-center justify-center gap-1.5 text-primary text-sm mt-3">
              <Building2 size={14} />
              {agent.properties} Properties
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
