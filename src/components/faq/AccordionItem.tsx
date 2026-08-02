"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { fadeUp } from "@/lib/motion";
import { useReducedMotion } from "@/lib/hooks";

interface AccordionItemProps {
  index: number;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

const ACCENT_THEMES = [
  { border: "border-violet-500", tint: "from-violet-500/12", iconBg: "bg-violet-500", text: "text-violet-700" },
  { border: "border-blue-500", tint: "from-blue-500/12", iconBg: "bg-blue-500", text: "text-blue-700" },
  { border: "border-indigo-500", tint: "from-indigo-500/12", iconBg: "bg-indigo-500", text: "text-indigo-700" },
  { border: "border-emerald-500", tint: "from-emerald-500/12", iconBg: "bg-emerald-500", text: "text-emerald-700" },
  { border: "border-amber-500", tint: "from-amber-500/12", iconBg: "bg-amber-500", text: "text-amber-700" },
  { border: "border-teal-500", tint: "from-teal-500/12", iconBg: "bg-teal-500", text: "text-teal-700" },
] as const;

export default function AccordionItem({ index, question, answer, isOpen, onToggle }: AccordionItemProps) {
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;
  const reducedMotion = useReducedMotion();
  const theme = ACCENT_THEMES[index % ACCENT_THEMES.length];

  return (
    <motion.div
      variants={fadeUp}
      className={`glass relative overflow-hidden rounded-2xl border-l-4 transition-colors duration-300 ${
        isOpen ? theme.border : "border-transparent hover:bg-foreground/[0.02]"
      }`}
    >
      {isOpen && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${theme.tint} via-transparent to-transparent transition-opacity duration-300`}
        />
      )}

      <h3 className="relative z-10">
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400"
        >
          <span
            className={`font-heading text-base font-medium transition-colors duration-300 sm:text-lg ${
              isOpen ? theme.text : "text-foreground"
            }`}
          >
            {question}
          </span>
          <motion.span
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
              isOpen ? `${theme.iconBg} text-white` : "bg-foreground/[0.06] text-accent-300"
            }`}
          >
            <ChevronDown size={16} aria-hidden="true" />
          </motion.span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 overflow-hidden"
          >
            <p className="px-6 pb-5 text-sm leading-relaxed text-muted">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
