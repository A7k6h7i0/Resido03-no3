"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Bath, BedDouble, Check, GitCompareArrows, Maximize2, X } from "lucide-react";
import { properties } from "@/data/properties";

export default function CompareTable() {
  const [selected, setSelected] = useState<string[]>([properties[0].id, properties[1].id]);

  const toggleProperty = (id: string) => {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((p) => p !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const compared = properties.filter((p) => selected.includes(p.id));

  return (
    <section className="section-padding bg-section">
      <div className="container-resido">
        <div className="mb-8">
          <h3 className="text-heading font-semibold mb-4 flex items-center gap-2">
            <GitCompareArrows size={20} className="text-primary" />
            Select properties to compare (max 3)
          </h3>
          <div className="flex flex-wrap gap-3">
            {properties.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => toggleProperty(p.id)}
                className={`px-4 py-2 rounded text-sm font-medium transition-all ${
                  selected.includes(p.id)
                    ? "bg-primary text-white"
                    : "bg-white text-body border border-border hover:border-primary"
                }`}
              >
                {selected.includes(p.id) ? "✓ " : ""}
                {p.title}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {compared.length >= 2 ? (
            <motion.div
              key={selected.join("-")}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="overflow-x-auto"
            >
              <table className="w-full min-w-[700px] bg-white rounded-lg property-card-shadow border border-border/40">
                <thead>
                  <tr className="border-b border-border">
                    <th className="p-4 text-left text-heading font-semibold w-40">Feature</th>
                    {compared.map((p) => (
                      <th key={p.id} className="p-4 text-center">
                        <button
                          type="button"
                          onClick={() => toggleProperty(p.id)}
                          className="float-right text-body hover:text-red-500"
                          aria-label={`Remove ${p.title}`}
                        >
                          <X size={16} />
                        </button>
                        <div className="relative h-[140px] w-full rounded overflow-hidden mb-3">
                          <Image src={p.image} alt={p.title} fill className="object-cover" />
                        </div>
                        <Link
                          href={`/listings/${p.slug}`}
                          className="text-heading font-semibold hover:text-primary"
                        >
                          {p.title}
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      label: "Price",
                      render: (p: (typeof properties)[0]) => `$${p.price.toLocaleString()}`,
                    },
                    { label: "Type", render: (p: (typeof properties)[0]) => p.type },
                    {
                      label: "Beds",
                      render: (p: (typeof properties)[0]) => (
                        <span className="flex items-center justify-center gap-1">
                          <BedDouble size={14} className="text-primary" />
                          {p.beds}
                        </span>
                      ),
                    },
                    {
                      label: "Baths",
                      render: (p: (typeof properties)[0]) => (
                        <span className="flex items-center justify-center gap-1">
                          <Bath size={14} className="text-primary" />
                          {p.baths}
                        </span>
                      ),
                    },
                    {
                      label: "Sqft",
                      render: (p: (typeof properties)[0]) => (
                        <span className="flex items-center justify-center gap-1">
                          <Maximize2 size={14} className="text-primary" />
                          {p.sqft}
                        </span>
                      ),
                    },
                    { label: "Location", render: (p: (typeof properties)[0]) => p.location },
                  ].map((row) => (
                    <tr key={row.label} className="border-b border-border/60">
                      <td className="p-4 text-heading font-medium text-sm">{row.label}</td>
                      {compared.map((p) => (
                        <td key={p.id} className="p-4 text-center text-body text-sm">
                          {row.render(p)}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <td className="p-4 text-heading font-medium text-sm">Amenities</td>
                    {compared.map((p) => (
                      <td key={p.id} className="p-4">
                        <ul className="space-y-1">
                          {p.amenities.map((a) => (
                            <li
                              key={a}
                              className="flex items-center justify-center gap-1 text-xs text-body"
                            >
                              <Check size={12} className="text-primary" />
                              {a}
                            </li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </motion.div>
          ) : (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-body py-12 bg-white rounded-lg"
            >
              Select at least 2 properties to compare.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
