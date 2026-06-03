"use client";

import { motion } from "framer-motion";
import { ClipboardList, MapPin, Users } from "lucide-react";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionHeading from "@/components/shared/SectionHeading";

const steps = [
  {
    count: 1,
    icon: MapPin,
    title: "Evaluate Property",
    description:
      "There are many variations of passages of Lorem Ipsum available, but the majority have Ipsum available.",
  },
  {
    count: 2,
    icon: Users,
    title: "Meet Your Agent",
    description:
      "There are many variations of passages of Lorem Ipsum available, but the majority have Ipsum available.",
  },
  {
    count: 3,
    icon: ClipboardList,
    title: "Close The Deal",
    description:
      "There are many variations of passages of Lorem Ipsum available, but the majority have Ipsum available.",
  },
];

export default function HowItWorks() {
  return (
    <section className="section-padding bg-white">
      <div className="container-resido">
        <AnimatedSection>
          <SectionHeading
            title="How It Works?"
            subtitle="At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores"
          />
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <AnimatedSection key={step.count} delay={index * 0.15}>
              <motion.div
                whileHover={{ y: -5 }}
                className="relative text-center px-4"
              >
                <div className="relative inline-flex mb-6">
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-white text-sm font-bold flex items-center justify-center z-10">
                    {step.count}
                  </span>
                  <div className="w-20 h-20 rounded-full bg-primary-light flex items-center justify-center">
                    <step.icon size={32} className="text-primary" />
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-[2px] bg-border/60" />
                )}
                <h4 className="text-heading text-lg font-semibold mb-3">{step.title}</h4>
                <p className="text-body text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
