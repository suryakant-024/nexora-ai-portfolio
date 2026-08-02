"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fadeUp } from "@/lib/motion";
import { SERVICE_ICONS } from "@/lib/service-icons";
import type { ServiceIcon } from "@/lib/constants";

const MotionLink = motion(Link);

interface ServiceCardProps {
  icon: ServiceIcon;
  title: string;
  description: string;
  slug?: string;
}

interface ServiceTheme {
  gradient: string;
  iconColor: string;
  glow: string;
}

const SERVICE_THEMES: Record<string, ServiceTheme> = {
  "ai-chatbots": {
    gradient: "from-violet-500 to-purple-700",
    iconColor: "text-violet-600",
    glow: "rgba(139,92,246,0.45)",
  },
  "lead-automation": {
    gradient: "from-blue-500 to-blue-700",
    iconColor: "text-blue-600",
    glow: "rgba(59,130,246,0.45)",
  },
  "crm-automation": {
    gradient: "from-indigo-500 to-indigo-700",
    iconColor: "text-indigo-600",
    glow: "rgba(99,102,241,0.45)",
  },
  "whatsapp-automation": {
    gradient: "from-green-500 to-green-700",
    iconColor: "text-green-600",
    glow: "rgba(34,197,94,0.45)",
  },
  "ai-dashboards": {
    gradient: "from-cyan-500 to-teal-600",
    iconColor: "text-cyan-600",
    glow: "rgba(20,184,166,0.45)",
  },
  "business-intelligence": {
    gradient: "from-amber-500 to-orange-600",
    iconColor: "text-amber-600",
    glow: "rgba(245,158,11,0.45)",
  },
  "appointment-systems": {
    gradient: "from-pink-500 to-rose-600",
    iconColor: "text-pink-600",
    glow: "rgba(236,72,153,0.45)",
  },
  "email-automation": {
    gradient: "from-red-500 to-orange-500",
    iconColor: "text-red-600",
    glow: "rgba(239,68,68,0.45)",
  },
  "custom-ai-agents": {
    gradient: "from-emerald-500 to-emerald-700",
    iconColor: "text-emerald-600",
    glow: "rgba(16,185,129,0.45)",
  },
};

const DEFAULT_THEME: ServiceTheme = {
  gradient: "from-accent-500 to-accent-600",
  iconColor: "text-accent-600",
  glow: "var(--color-accent-glow)",
};

const restingShadow = "0 20px 45px -20px rgba(15,23,42,0.35)";

export default function ServiceCard({ icon, title, description, slug }: ServiceCardProps) {
  const Icon = SERVICE_ICONS[icon];
  const theme = (slug && SERVICE_THEMES[slug]) || DEFAULT_THEME;

  const cardClassName = `group relative block cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-br ${theme.gradient} p-6 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background`;

  const content = (
    <>
      <motion.div
        whileHover={{ scale: 1.08, rotate: -4 }}
        transition={{ duration: 0.3 }}
        className={`flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm ${theme.iconColor}`}
      >
        <Icon size={20} aria-hidden="true" />
      </motion.div>

      <h3 className="mt-5 font-heading text-lg font-semibold text-white">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-white/85">{description}</p>

      {slug && (
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-white/80 transition-colors duration-300 group-hover:text-white group-focus-visible:text-white">
          Learn more
          <ArrowRight
            size={14}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1"
          />
        </span>
      )}
    </>
  );

  const motionProps = {
    variants: fadeUp,
    style: { boxShadow: restingShadow },
    whileHover: { y: -6, boxShadow: `0 30px 60px -12px ${theme.glow}` },
    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] as const },
    className: cardClassName,
  };

  if (!slug) {
    return <motion.div {...motionProps}>{content}</motion.div>;
  }

  return (
    <div className="group/card relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-14 right-5 z-20 opacity-0 transition-all duration-300 group-hover/card:-translate-y-1 group-hover/card:opacity-100 group-focus-within/card:-translate-y-1 group-focus-within/card:opacity-100"
      >
        <span className="relative flex items-center whitespace-nowrap rounded-full bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xl shadow-black/30">
          Click to explore this service
          <span className="absolute -bottom-1.5 right-8 h-3 w-3 rotate-45 bg-neutral-900" />
        </span>
      </div>

      <MotionLink href={`/services/${slug}`} {...motionProps}>
        {content}
      </MotionLink>
    </div>
  );
}
