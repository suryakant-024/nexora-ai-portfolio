"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone, PhoneCall } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { useReducedMotion } from "@/lib/hooks";
import { CONTACT_INFO } from "@/lib/constants";
import { useBookingModal } from "@/components/booking/BookingModalProvider";

export default function FinalCTA() {
  const reducedMotion = useReducedMotion();
  const { openBookingModal } = useBookingModal();

  return (
    <section id="contact" aria-label="Get started" className="relative isolate scroll-mt-24 overflow-hidden px-6 py-32 lg:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0 opacity-40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--color-background)_78%)]" />

        <motion.div
          className="absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-glow blur-[140px]"
          animate={reducedMotion ? undefined : { opacity: [0.5, 0.85, 0.5], scale: [1, 1.08, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <motion.div
        variants={staggerContainer(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="relative mx-auto max-w-4xl text-center"
      >
        <motion.div variants={fadeUp} className="inline-flex items-center rounded-full border border-accent-200/70 bg-background/70 px-4 py-2 text-sm font-medium text-accent-600 shadow-sm">
          Let&apos;s talk
        </motion.div>

        <motion.h2
          variants={fadeUp}
          className="mt-6 text-4xl font-semibold leading-[1.1] text-foreground sm:text-5xl lg:text-6xl"
        >
          Book Your <span className="text-gradient-accent">Free Strategy Call</span>
        </motion.h2>

        <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Tell me what is slowing your business down and I&apos;ll help you map out the next step with clarity, focus, and zero pressure.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <button type="button" onClick={openBookingModal} className={buttonClasses("cta", "w-full sm:w-auto")}>
            Book Free Strategy Call
            <ArrowRight size={16} aria-hidden="true" />
          </button>
          <a href="#contact" className={buttonClasses("secondary", "w-full sm:w-auto")}>
            <PhoneCall size={16} aria-hidden="true" />
            Contact Us
          </a>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mx-auto mt-8 max-w-2xl rounded-[2rem] border border-accent-200/70 bg-white/70 p-6 text-left shadow-[0_20px_60px_-25px_rgba(79,70,229,0.25)] backdrop-blur sm:p-8"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent-600">
            Reach me directly
          </p>
          <p className="mt-2 text-base leading-relaxed text-muted">
            Prefer to talk now? Use either of these direct options and I&apos;ll get back to you promptly.
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="flex flex-1 items-center gap-3 rounded-2xl border border-accent-200/70 bg-background/70 px-4 py-4 text-sm font-medium text-foreground transition-all hover:border-accent-400 hover:bg-accent-50"
            >
              <Mail size={18} className="text-accent-500" aria-hidden="true" />
              <span className="break-all">{CONTACT_INFO.email}</span>
            </a>
            <a
              href={`tel:${CONTACT_INFO.phoneHref}`}
              className="flex flex-1 items-center gap-3 rounded-2xl border border-accent-200/70 bg-background/70 px-4 py-4 text-sm font-medium text-foreground transition-all hover:border-accent-400 hover:bg-accent-50"
            >
              <Phone size={18} className="text-accent-500" aria-hidden="true" />
              <span>{CONTACT_INFO.phone}</span>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
