"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/services/ServiceCard";
import { SERVICES } from "@/lib/constants";
import { staggerContainer } from "@/lib/motion";

export default function Services() {
  return (
    <section id="services" aria-label="Services" className="px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="What We Automate"
          title="One Connected System, From First Message to Final Invoice"
          subtitle="Most businesses lose time — and customers — stitching together separate tools that don't share data. Suryakant Automation connects the whole journey: lead capture, instant follow-ups, booking, CRM, and reporting, all in one system that runs itself. Nothing slips through the cracks, and your team stays focused on the work that actually grows revenue."
        />

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
