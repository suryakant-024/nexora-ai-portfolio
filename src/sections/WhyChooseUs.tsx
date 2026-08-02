"use client";

import { motion, type Variants } from "framer-motion";
import { X, Check, Zap } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { COMPARISON_ROWS } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { useReducedMotion } from "@/lib/hooks";

const checkPop: Variants = {
  hidden: { scale: 0, opacity: 0 },
  show: {
    scale: 1,
    opacity: 1,
    transition: { type: "spring", stiffness: 420, damping: 14 },
  },
};

export default function WhyChooseUs() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="about" aria-label="Why choose us" className="px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="The Difference Between Chasing Work and Running a Machine"
          subtitle="Right now your business runs on someone remembering to follow up, someone catching the message, someone building the report. That's not a system — it's a set of things waiting to be dropped. Here's the same business with an AI backend doing the catching, following up, and reporting automatically, so nothing depends on anyone being on top of it."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Traditional */}
          <motion.div
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="rounded-3xl border border-foreground/10 bg-foreground/[0.03] p-8"
          >
            <motion.p variants={fadeUp} className="text-sm font-medium text-muted-2">
              Traditional Operations
            </motion.p>
            <motion.h3 variants={fadeUp} className="mt-1 font-heading text-2xl font-semibold text-muted">
              Manual &amp; reactive
            </motion.h3>

            <ul className="mt-8 flex flex-col gap-5">
              {COMPARISON_ROWS.map((row) => (
                <motion.li key={row.label} variants={fadeUp} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-danger/10 text-muted-2">
                    <X size={12} strokeWidth={3} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-muted-2">{row.label}</p>
                    <p className="text-sm text-muted">{row.traditional}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* AI Automation */}
          <motion.div
            variants={staggerContainer(0.08, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            whileHover={reducedMotion ? undefined : { y: -6 }}
            animate={
              reducedMotion
                ? undefined
                : {
                    boxShadow: [
                      "0 30px 80px -30px rgba(79,70,229,0.35)",
                      "0 35px 90px -25px rgba(79,70,229,0.55)",
                      "0 30px 80px -30px rgba(79,70,229,0.35)",
                    ],
                  }
            }
            transition={
              reducedMotion
                ? { duration: 0.3 }
                : { boxShadow: { duration: 3.2, repeat: Infinity, ease: "easeInOut" }, y: { duration: 0.3 } }
            }
            style={{ boxShadow: "0 30px 80px -30px rgba(79,70,229,0.35)" }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-8 ring-1 ring-white/10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-white/10 blur-3xl"
            />

            <motion.span
              variants={fadeUp}
              className="absolute right-6 top-6 z-10 flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-violet-700 shadow-md"
            >
              <Zap size={12} aria-hidden="true" /> With Suryakant Automation
            </motion.span>

            <div className="relative z-10">
              <motion.p variants={fadeUp} className="text-sm font-medium text-white/80">
                With AI Automation
              </motion.p>
              <motion.h3 variants={fadeUp} className="mt-1 font-heading text-2xl font-semibold text-white">
                Instant &amp; proactive
              </motion.h3>

              <ul className="mt-8 flex flex-col gap-5">
                {COMPARISON_ROWS.map((row) => (
                  <motion.li key={row.label} variants={fadeUp} className="flex items-start gap-3">
                    <motion.span
                      variants={checkPop}
                      transition={reducedMotion ? { duration: 0 } : undefined}
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-success"
                    >
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                    </motion.span>
                    <div>
                      <p className="text-xs font-medium text-white/70">{row.label}</p>
                      <p className="text-sm text-white">{row.automated}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
