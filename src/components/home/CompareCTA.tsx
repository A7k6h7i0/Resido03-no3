"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GitCompareArrows } from "lucide-react";
import AnimatedSection from "@/components/shared/AnimatedSection";

export default function CompareCTA() {
  return (
    <section className="py-16 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
      </div>
      <div className="container-resido relative z-10">
        <AnimatedSection>
          <motion.div
            initial={{ scale: 0.95 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left"
          >
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center animate-float">
                <GitCompareArrows size={32} className="text-white" />
              </div>
              <div>
                <h3 className="text-white text-2xl md:text-3xl font-semibold mb-2">
                  Compare Listings
                </h3>
                <p className="text-white/80 max-w-lg">
                  Compare properties side by side based on amenities, price, location and more
                  to make the best decision.
                </p>
              </div>
            </div>
            <Link
              href="/compare"
              className="inline-flex items-center gap-2 bg-white text-primary font-semibold px-8 py-3.5 rounded hover:bg-primary-light transition-colors shrink-0"
            >
              Compare Now
            </Link>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}
