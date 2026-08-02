"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import { useReducedMotion } from "@/lib/hooks";

/** Bump this key (e.g. to "offerBarDismissed_v2") to re-show the bar for everyone after the offer changes. */
const DISMISS_KEY = "offerBarDismissed_v1";

/** Real fixed deadline — not per-visitor. Edit this date (and the copy below) when the offer changes. */
const OFFER_DEADLINE = new Date("2026-08-31T23:59:59");
const OFFER_DEADLINE_LABEL = "Aug 31, 2026";

export const OFFER_BAR_HEIGHT_PX = 44;

export default function OfferBar() {
  const reducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function init() {
      let dismissed = false;
      try {
        dismissed = localStorage.getItem(DISMISS_KEY) === "1";
      } catch {
        // localStorage unavailable — treat as not dismissed
      }
      const expired = Date.now() > OFFER_DEADLINE.getTime();
      setVisible(!dismissed && !expired);
      setMounted(true);
    }
    init();
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--offer-bar-h",
      visible ? `${OFFER_BAR_HEIGHT_PX}px` : "0px"
    );
  }, [visible]);

  function handleDismiss() {
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // localStorage unavailable — dismissal just won't persist across visits
    }
    setVisible(false);
  }

  if (!mounted) return null;

  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.div
          initial={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
          animate={{ height: OFFER_BAR_HEIGHT_PX, opacity: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.15 : 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 top-0 z-50 overflow-hidden bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600"
        >
          <div className="mx-auto flex h-11 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
            <p className="min-w-0 flex-1 truncate text-center text-xs font-medium text-white sm:text-sm">
              <span className="hidden md:inline">
                Launch offer: 20% off your first automation project — book a
                free strategy call before {OFFER_DEADLINE_LABEL}.
              </span>
              <span className="md:hidden">
                20% off your first project — ends {OFFER_DEADLINE_LABEL}.
              </span>
            </p>

            <Link
              href="/#contact"
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-white/25"
            >
              Claim offer <ArrowRight size={12} aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Dismiss offer"
              className="shrink-0 rounded-full p-1 text-white/70 transition-colors hover:bg-white/15 hover:text-white"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
