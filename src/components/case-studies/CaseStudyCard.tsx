"use client";

import { motion } from "framer-motion";
import { Building2 } from "lucide-react";
import Counter from "@/components/ui/Counter";
import { fadeUp } from "@/lib/motion";
import { useReducedMotion } from "@/lib/hooks";
import type { CASE_STUDIES } from "@/lib/constants";

type CaseStudy = (typeof CASE_STUDIES)[number];

const CASE_THEMES = {
  blue: {
    border: "border-blue-500",
    tint: "from-blue-500/12",
    iconBg: "bg-blue-500",
    metricText: "text-blue-600",
    glow: "rgba(59,130,246,0.45)",
  },
  green: {
    border: "border-emerald-500",
    tint: "from-emerald-500/12",
    iconBg: "bg-emerald-500",
    metricText: "text-emerald-600",
    glow: "rgba(16,185,129,0.45)",
  },
  violet: {
    border: "border-violet-500",
    tint: "from-violet-500/12",
    iconBg: "bg-violet-500",
    metricText: "text-violet-600",
    glow: "rgba(139,92,246,0.45)",
  },
} as const;

export type CaseStudyColor = keyof typeof CASE_THEMES;

const restingShadow = "0 20px 45px -20px rgba(15,23,42,0.25)";

export default function CaseStudyCard({
  company,
  industry,
  summary,
  metrics,
  color = "blue",
}: CaseStudy & { color?: CaseStudyColor }) {
  const theme = CASE_THEMES[color];
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      variants={fadeUp}
      style={{ boxShadow: restingShadow }}
      whileHover={
        reducedMotion
          ? undefined
          : { y: -6, boxShadow: `0 30px 60px -15px ${theme.glow}` }
      }
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={`glass-strong relative flex flex-col overflow-hidden rounded-3xl border-l-4 p-7 ${theme.border}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${theme.tint} via-transparent to-transparent`}
      />

      <div className="relative z-10 flex flex-col">
        <div className="flex items-center gap-3">
          <span className={`flex h-10 w-10 items-center justify-center rounded-full text-white ${theme.iconBg}`}>
            <Building2 size={18} aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-heading text-base font-semibold text-foreground">{company}</h3>
            <p className="text-xs text-muted-2">{industry}</p>
          </div>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-muted">{summary}</p>

        <div className="mt-7 grid grid-cols-3 gap-3 border-t border-foreground/10 pt-6">
          {metrics.map((metric) => (
            <div key={metric.label}>
              <p className={`font-heading text-xl font-bold sm:text-2xl ${theme.metricText}`}>
                <Counter
                  value={metric.value}
                  prefix={"prefix" in metric ? metric.prefix : ""}
                  suffix={"suffix" in metric ? metric.suffix : ""}
                />
              </p>
              <p className="mt-1 text-[11px] leading-tight text-muted">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
