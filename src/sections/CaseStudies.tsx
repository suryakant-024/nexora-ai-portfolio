"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import CaseStudyCard, { type CaseStudyColor } from "@/components/case-studies/CaseStudyCard";
import { CASE_STUDIES } from "@/lib/constants";
import { staggerContainer } from "@/lib/motion";

const CASE_COLORS: CaseStudyColor[] = ["blue", "green", "violet"];

export default function CaseStudies() {
  return (
    <section id="case-studies" aria-label="Case studies" className="px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Case Studies"
          title="The Kind of Results Automation Delivers"
          subtitle="These are illustrative examples of what businesses typically gain in the first few months of automating their operations — faster response times, recovered leads, and hours handed back to the team. As Suryakant Automation works with more clients, real results will take their place here."
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {CASE_STUDIES.map((study, i) => (
            <CaseStudyCard key={study.company} {...study} color={CASE_COLORS[i % CASE_COLORS.length]} />
          ))}
        </motion.div>

        <p className="mt-8 text-center text-xs text-muted-2">
          Illustrative example outcomes based on typical automation results — not verified client data.
        </p>
      </div>
    </section>
  );
}
