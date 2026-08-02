"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import Counter from "@/components/ui/Counter";
import Sparkline from "@/components/dashboard/Sparkline";
import { fadeUp } from "@/lib/motion";

export const KPI_THEMES = {
  green: {
    gradient: "from-emerald-500 to-green-700",
    iconText: "text-emerald-600",
    glow: "rgba(16,185,129,0.5)",
  },
  blue: {
    gradient: "from-blue-500 to-blue-700",
    iconText: "text-blue-600",
    glow: "rgba(59,130,246,0.5)",
  },
  violet: {
    gradient: "from-violet-500 to-purple-700",
    iconText: "text-violet-600",
    glow: "rgba(139,92,246,0.5)",
  },
  amber: {
    gradient: "from-amber-500 to-orange-600",
    iconText: "text-amber-600",
    glow: "rgba(245,158,11,0.5)",
  },
} as const;

export type KpiColor = keyof typeof KPI_THEMES;

const restingShadow = "0 20px 45px -20px rgba(15,23,42,0.35)";

interface KpiCardProps {
  icon: LucideIcon;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  trend: string;
  sparklineData?: number[];
  sparklineVariant?: "line" | "area" | "bar";
  color?: KpiColor;
}

export default function KpiCard({
  icon: Icon,
  label,
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  trend,
  sparklineData,
  sparklineVariant = "line",
  color = "violet",
}: KpiCardProps) {
  const theme = KPI_THEMES[color];

  return (
    <motion.div
      variants={fadeUp}
      style={{ boxShadow: restingShadow }}
      whileHover={{ y: -4, boxShadow: `0 30px 60px -12px ${theme.glow}` }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br p-5 ${theme.gradient}`}
    >
      <div className="flex items-center justify-between">
        <span className={`flex h-9 w-9 items-center justify-center rounded-full bg-white ${theme.iconText}`}>
          <Icon size={16} aria-hidden="true" />
        </span>
        <span className="text-xs font-semibold text-white">{trend}</span>
      </div>

      <p className="mt-4 font-heading text-2xl font-semibold text-white sm:text-3xl">
        <Counter value={value} prefix={prefix} suffix={suffix} decimals={decimals} />
      </p>
      <p className="mt-1 text-xs text-white/80">{label}</p>

      {sparklineData && (
        <div className="mt-3">
          <Sparkline data={sparklineData} variant={sparklineVariant} color="#ffffff" />
        </div>
      )}
    </motion.div>
  );
}
