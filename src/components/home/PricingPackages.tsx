"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionHeading from "@/components/shared/SectionHeading";
import { pricingPlans } from "@/data/locations";

export default function PricingPackages() {
  return (
    <section className="section-padding bg-white">
      <div className="container-resido">
        <AnimatedSection>
          <SectionHeading
            title="See our packages"
            subtitle="At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores"
          />
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {pricingPlans.map((plan, index) => (
            <AnimatedSection key={plan.name} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -8, scale: plan.featured ? 1.02 : 1 }}
                className={`relative rounded-lg p-8 h-full flex flex-col ${
                  plan.featured
                    ? "bg-primary text-white shadow-[0_20px_50px_rgba(30,115,190,0.3)] scale-105 z-10"
                    : "bg-white border border-border property-card-shadow"
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-heading text-white text-xs font-semibold px-4 py-1 rounded-full">
                    Popular
                  </span>
                )}
                <div className="text-center mb-6">
                  <h4
                    className={`text-4xl font-bold mb-2 ${
                      plan.featured ? "text-white" : "text-primary"
                    }`}
                  >
                    ${plan.price}
                  </h4>
                  <h5
                    className={`text-lg font-semibold ${
                      plan.featured ? "text-white" : "text-heading"
                    }`}
                  >
                    {plan.name}
                  </h5>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex items-center gap-3 text-sm ${
                        plan.featured ? "text-white/90" : "text-body"
                      }`}
                    >
                      <Check
                        size={16}
                        className={plan.featured ? "text-white" : "text-primary"}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/pricing"
                  className={`block text-center py-3 rounded font-semibold text-sm transition-all ${
                    plan.featured
                      ? "bg-white text-primary hover:bg-primary-light"
                      : "bg-primary text-white hover:bg-primary-dark"
                  }`}
                >
                  Choose Plan
                </Link>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
