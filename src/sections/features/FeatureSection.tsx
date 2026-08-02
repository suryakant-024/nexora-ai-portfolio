"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/motion";
import CheckListItem from "@/components/ui/CheckListItem";

interface FeatureSectionProps {
  id: string;
  eyebrow?: string;
  heading: string;
  body: string;
  bullets: readonly string[];
  reverse?: boolean;
  visualFirstOnMobile?: boolean;
  visual: React.ReactNode;
}

export default function FeatureSection({
  id,
  heading,
  body,
  bullets,
  reverse = false,
  visualFirstOnMobile = false,
  visual,
}: FeatureSectionProps) {
  return (
    <section id={id} aria-label={heading} className="px-6 py-20 lg:px-8">
      <div
        className={`mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16 ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2
            variants={fadeUp}
            className="text-3xl font-semibold leading-tight text-foreground sm:text-4xl"
          >
            {heading}
          </motion.h2>

          <motion.p variants={fadeUp} className="mt-4 max-w-lg text-base leading-relaxed text-muted">
            {body}
          </motion.p>

          <motion.ul variants={staggerContainer(0.1)} className="mt-8 flex flex-col gap-4">
            {bullets.map((bullet) => (
              <CheckListItem key={bullet}>{bullet}</CheckListItem>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className={visualFirstOnMobile ? "order-first lg:order-none" : undefined}
        >
          {visual}
        </motion.div>
      </div>
    </section>
  );
}
