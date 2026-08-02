"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { staggerContainer } from "@/lib/motion";
import { useReducedMotion } from "@/lib/hooks";
import { useBookingModal } from "@/components/booking/BookingModalProvider";

// Solid white on dark violet gives ~7:1 contrast (WCAG AAA) — deliberately not the
// shared gradient `cta` button here, since that color would blend into this card's
// own indigo/violet/purple gradient background.
const ctaClassName =
  "inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-violet-700 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-8px_rgba(0,0,0,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-violet-700 sm:w-auto";

const cardReveal: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.94 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Pricing() {
  const reducedMotion = useReducedMotion();
  const { openBookingModal } = useBookingModal();

  return (
    <section id="pricing" aria-label="Pricing" className="relative overflow-hidden px-6 py-28 lg:px-8">
      {/* subtle decorative accents */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0 opacity-30" />
        <div className="absolute left-[8%] top-1/4 h-64 w-64 rounded-full bg-violet-500/15 blur-[100px]" />
        <div className="absolute right-[8%] bottom-1/4 h-64 w-64 rounded-full bg-blue-500/15 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Pricing"
          title="Pricing That Pays for Itself in Saved Time"
          subtitle="Every business is different, so we price to scope. Book a free strategy call and we'll map out exactly what you need — and what it costs — with no surprises."
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 flex justify-center"
        >
          <motion.div variants={cardReveal} className="w-full max-w-xl">
            {/* continuous glow pulse, kept separate from the entrance variant above — paint-only, never moves the card or its CTA */}
            <motion.div
              animate={
                reducedMotion
                  ? undefined
                  : {
                      boxShadow: [
                        "0 30px 90px -30px rgba(99,102,241,0.4)",
                        "0 35px 100px -25px rgba(99,102,241,0.6)",
                        "0 30px 90px -30px rgba(99,102,241,0.4)",
                      ],
                    }
              }
              transition={
                reducedMotion
                  ? undefined
                  : { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }
              style={{ boxShadow: "0 30px 90px -30px rgba(99,102,241,0.4)" }}
              className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-10 text-center ring-1 ring-white/10 sm:p-14"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-white/10 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -left-10 h-56 w-56 rounded-full bg-white/10 blur-3xl"
              />

              <div className="relative z-10">
                <button type="button" onClick={openBookingModal} className={ctaClassName}>
                  Book Free Strategy Call
                  <ArrowRight size={16} aria-hidden="true" />
                </button>

                <p className="mt-5 flex items-center justify-center gap-1.5 text-sm text-white/80">
                  <ShieldCheck size={14} aria-hidden="true" />
                  Free 30-minute call · No obligation
                </p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
