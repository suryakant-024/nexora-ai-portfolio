"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { fadeUp } from "@/lib/motion";

export default function CheckListItem({ children }: { children: React.ReactNode }) {
  return (
    <motion.li variants={fadeUp} className="flex items-start gap-3">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-500/20 text-accent-300">
        <Check size={12} strokeWidth={3} aria-hidden="true" />
      </span>
      <span className="text-sm leading-relaxed text-muted sm:text-base">{children}</span>
    </motion.li>
  );
}
