"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";

export default function ContactForm() {
  return (
    <section className="section-padding bg-section">
      <div className="container-resido">
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="space-y-6">
            {[
              {
                icon: MapPin,
                title: "Our Address",
                text: "4789 Melrose Avenue, Los Angeles, CA 90029",
              },
              {
                icon: Phone,
                title: "Phone Number",
                text: "+1 (555) 123-4567",
              },
              {
                icon: Mail,
                title: "Email Address",
                text: "info@resido.com",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 rounded-lg property-card-shadow border border-border/40 flex gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-primary-light flex items-center justify-center shrink-0">
                  <item.icon size={20} className="text-primary" />
                </div>
                <div>
                  <h4 className="text-heading font-semibold mb-1">{item.title}</h4>
                  <p className="text-body text-sm">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-white p-8 rounded-lg property-card-shadow border border-border/40"
          >
            <h3 className="text-heading text-xl font-semibold mb-6">Send us a Message</h3>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-heading text-sm font-medium mb-1.5">Name</label>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full border border-border rounded px-4 py-3 text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-heading text-sm font-medium mb-1.5">Email</label>
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full border border-border rounded px-4 py-3 text-sm focus:outline-none focus:border-primary"
                  />
                </div>
              </div>
              <div>
                <label className="block text-heading text-sm font-medium mb-1.5">Subject</label>
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full border border-border rounded px-4 py-3 text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-heading text-sm font-medium mb-1.5">Message</label>
                <textarea
                  rows={5}
                  placeholder="Your Message"
                  className="w-full border border-border rounded px-4 py-3 text-sm focus:outline-none focus:border-primary resize-none"
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-theme"
              >
                <Send size={16} />
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
