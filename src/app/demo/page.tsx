"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { buttonClasses } from "@/components/ui/Button";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { useBookingModal } from "@/components/booking/BookingModalProvider";

export default function DemoPage() {
  const { openBookingModal } = useBookingModal();

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.12),_transparent_34%),radial-gradient(circle_at_85%_15%,_rgba(34,211,238,0.12),_transparent_30%)] px-6 py-24 text-foreground sm:px-8 lg:px-8 lg:py-28">
        <div className="mx-auto flex w-full max-w-6xl flex-col">
          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            animate="show"
            className="max-w-3xl"
          >
            <motion.div variants={fadeUp}>
              <Link
                href="/"
                className="inline-flex items-center text-sm font-medium text-muted transition-colors duration-300 hover:text-foreground"
              >
                ← Back to Home
              </Link>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-6 text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              See Suryakant Automation in Action
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-2xl text-lg leading-8 text-muted sm:text-xl"
            >
              A quick look at how AI automation wins customers for small businesses — around the clock.
            </motion.p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mx-auto mt-10 w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 p-3 shadow-[0_35px_100px_-35px_rgba(15,23,42,0.35)] backdrop-blur-xl"
          >
            <video
              className="w-full rounded-[1.5rem] bg-slate-950"
              controls
              playsInline
              preload="metadata"
              poster="/demo-poster.jpg"
            >
              <source src="/demo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </motion.div>

          <motion.section
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mx-auto mt-12 w-full max-w-5xl rounded-[2rem] border border-white/70 bg-white/80 px-6 py-8 shadow-[0_35px_100px_-40px_rgba(15,23,42,0.3)] backdrop-blur-xl sm:px-8 lg:px-10 lg:py-10"
          >
            <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
              What This Demo Covers
            </h2>

            <p className="mt-4 text-base leading-8 text-muted sm:text-lg">
              In just a few minutes, this demo shows how AI automation handles the work that quietly costs small businesses customers every day — the slow replies, the missed follow-ups, the no-shows, and the scattered customer information.
            </p>

            <ul className="mt-6 list-disc space-y-3 pl-5 text-base leading-8 text-muted sm:text-lg">
              <li>Instant AI replies that capture every lead the moment they reach you — day or night</li>
              <li>Automated booking and reminders that cut no-shows and keep your calendar full</li>
              <li>Automatic follow-ups that recover leads which would otherwise go cold</li>
              <li>One organized place for every customer, with a live dashboard of what&apos;s working</li>
              <li>Real examples across clinics, gyms, salons, and real estate agencies</li>
            </ul>

            <p className="mt-6 text-base leading-8 text-muted sm:text-lg">
              Whether you run a clinic, gym, salon, or agency, the same system works quietly in the background so your business keeps winning customers around the clock.
            </p>

            <button
              type="button"
              onClick={openBookingModal}
              className={buttonClasses("cta", "mt-8 w-full sm:w-auto")}
            >
              Book Free Strategy Call
            </button>
          </motion.section>
        </div>
      </main>
      <Footer />
    </>
  );
}
