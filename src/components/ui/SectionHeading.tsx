"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/motion";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={staggerContainer(0.12)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className={`${align === "center" ? "mx-auto text-center" : "text-left"} max-w-2xl ${className}`}
    >
      <motion.h2
        variants={fadeUp}
        className="text-3xl font-semibold leading-tight text-foreground sm:text-4xl"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p variants={fadeUp} className="mt-4 text-base leading-relaxed text-muted">
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
