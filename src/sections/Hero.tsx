"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import HeroBackground from "@/components/hero/HeroBackground";
import DashboardMockup from "@/components/hero/DashboardMockup";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { useBookingModal } from "@/components/booking/BookingModalProvider";

export default function Hero() {
  const { openBookingModal } = useBookingModal();

  return (
    <section
      id="home"
      style={{ paddingTop: "calc(8rem + var(--offer-bar-h, 0px))" }}
      className="relative flex min-h-screen items-center overflow-hidden pb-20 transition-[padding-top] duration-300"
    >
      <HeroBackground />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <motion.div
          variants={staggerContainer(0.15)}
          initial="hidden"
          animate="show"
        >
          <motion.h1
            variants={fadeUp}
            className="text-4xl font-semibold leading-[1.1] text-foreground sm:text-5xl lg:text-6xl"
          >
            Build AI Systems That Grow Your Business{" "}
            <span className="text-gradient-accent">While You Sleep</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            Every message you answer an hour late is a customer who&apos;s
            already moved on. We build AI automation that replies to new
            leads in seconds, books the appointment, and updates your CRM
            automatically — so your business keeps selling around the clock,
            even while you sleep.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={openBookingModal}
              className={buttonClasses("cta", "w-full sm:w-auto")}
            >
              Book Free Strategy Call
            </button>
            <Link href="/demo" className={buttonClasses("secondary", "w-full sm:w-auto")}>
              <Play size={16} aria-hidden="true" />
              Watch Demo
            </Link>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-12 flex items-center gap-8 text-xs text-muted-2"
          >
            <div>
              <p className="font-heading text-xl font-semibold text-foreground">40+</p>
              <p>Automations shipped</p>
            </div>
            <div className="h-8 w-px bg-foreground/10" />
            <div>
              <p className="font-heading text-xl font-semibold text-foreground">24/7</p>
              <p>AI-driven uptime</p>
            </div>
            <div className="h-8 w-px bg-foreground/10" />
            <div>
              <p className="font-heading text-xl font-semibold text-foreground">3x</p>
              <p>Faster response times</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <DashboardMockup />
        </motion.div>
      </div>
    </section>
  );
}
