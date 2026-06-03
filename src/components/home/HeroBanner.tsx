"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Search } from "lucide-react";
import { CITIES, IMAGES, PRICES, PROPERTY_TYPES } from "@/data/constants";

export default function HeroBanner() {
  return (
    <section className="relative min-h-[620px] md:min-h-[680px] flex items-center">
      <Image
        src={IMAGES.hero}
        alt="Find accessible homes to rent"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 hero-overlay" />

      <div className="container-resido relative z-10 py-16">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-heading text-[32px] md:text-[42px] lg:text-[48px] font-bold leading-tight mb-6">
              Find accessible homes to rent
            </h1>
            <p className="text-body text-base max-w-md hidden md:block">
              Discover thousands of properties for sale and rent. Search by location, price,
              and property type to find your perfect home.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white rounded-lg shadow-[0_20px_60px_rgba(0,0,0,0.12)] p-6 md:p-8"
          >
            <form action="/listings" method="get" className="space-y-4">
              <div>
                <div className="relative">
                  <input
                    type="text"
                    name="s"
                    placeholder="Keywords..."
                    className="w-full border border-border rounded px-4 py-3 pr-10 text-heading text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                  <MapPin
                    size={18}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-heading text-sm font-medium mb-1.5">
                    Min Price
                  </label>
                  <select
                    name="minprice"
                    className="w-full border border-border rounded px-3 py-2.5 text-sm text-body focus:outline-none focus:border-primary bg-white"
                    defaultValue=""
                  >
                    <option value="">No Min</option>
                    {PRICES.map((p) => (
                      <option key={`min-${p}`} value={p}>
                        ${p}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-heading text-sm font-medium mb-1.5">
                    Max Price
                  </label>
                  <select
                    name="maxprice"
                    className="w-full border border-border rounded px-3 py-2.5 text-sm text-body focus:outline-none focus:border-primary bg-white"
                    defaultValue=""
                  >
                    <option value="">No Max</option>
                    {PRICES.map((p) => (
                      <option key={`max-${p}`} value={p}>
                        ${p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-heading text-sm font-medium mb-1.5">
                    Property Type
                  </label>
                  <select
                    name="type"
                    className="w-full border border-border rounded px-3 py-2.5 text-sm text-body focus:outline-none focus:border-primary bg-white"
                    defaultValue=""
                  >
                    <option value="">Select Category</option>
                    {PROPERTY_TYPES.map((t) => (
                      <option key={t} value={t.toLowerCase()}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-heading text-sm font-medium mb-1.5">
                    Bed Rooms
                  </label>
                  <select
                    name="beds"
                    className="w-full border border-border rounded px-3 py-2.5 text-sm text-body focus:outline-none focus:border-primary bg-white"
                    defaultValue=""
                  >
                    <option value="">No Room</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-heading text-sm font-medium mb-1.5">
                  Property Location
                </label>
                <select
                  name="city"
                  className="w-full border border-border rounded px-3 py-2.5 text-sm text-body focus:outline-none focus:border-primary bg-white"
                  defaultValue=""
                >
                  <option value="">All Cities</option>
                  {CITIES.map((c) => (
                    <option key={c} value={c.toLowerCase().replace(/\s+/g, "-")}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-theme w-full py-3.5 mt-2"
              >
                <Search size={18} />
                Search Result
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
