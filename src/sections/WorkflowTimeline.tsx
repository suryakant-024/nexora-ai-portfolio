"use client";

import { motion, type Variants } from "framer-motion";
import {
  Inbox,
  Sparkles,
  Users,
  MessageCircle,
  BellRing,
  LayoutDashboard,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { WORKFLOW_STEPS, type TimelineIcon } from "@/lib/constants";
import { useReducedMotion } from "@/lib/hooks";

const ICONS: Record<TimelineIcon, LucideIcon> = {
  Inbox,
  Sparkles,
  Users,
  MessageCircle,
  BellRing,
  LayoutDashboard,
};

const STEP_THEMES = [
  { gradient: "from-blue-500 to-blue-700", glow: "rgba(59,130,246,0.55)" },
  { gradient: "from-violet-500 to-purple-700", glow: "rgba(139,92,246,0.55)" },
  { gradient: "from-indigo-500 to-indigo-700", glow: "rgba(99,102,241,0.55)" },
  { gradient: "from-green-500 to-green-700", glow: "rgba(34,197,94,0.55)" },
  { gradient: "from-amber-500 to-orange-600", glow: "rgba(245,158,11,0.55)" },
  { gradient: "from-teal-500 to-cyan-600", glow: "rgba(20,184,166,0.55)" },
] as const;

const LINE_GRADIENT_HORIZONTAL =
  "linear-gradient(to right, #3b82f6, #8b5cf6, #6366f1, #22c55e, #f59e0b, #14b8a6)";
const LINE_GRADIENT_VERTICAL =
  "linear-gradient(to bottom, #3b82f6, #8b5cf6, #6366f1, #22c55e, #f59e0b, #14b8a6)";

const stepReveal: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.85 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

const stepStagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

function StepIcon({
  icon,
  theme,
  reducedMotion,
}: {
  icon: TimelineIcon;
  theme: (typeof STEP_THEMES)[number];
  reducedMotion: boolean;
}) {
  const Icon = ICONS[icon];
  return (
    <motion.span
      whileHover={
        reducedMotion
          ? undefined
          : { y: -4, boxShadow: `0 18px 34px -8px ${theme.glow}` }
      }
      animate={
        reducedMotion
          ? undefined
          : {
              boxShadow: [
                `0 0 0 0 ${theme.glow}`,
                `0 0 0 10px rgba(0,0,0,0)`,
                `0 0 0 0 rgba(0,0,0,0)`,
              ],
            }
      }
      transition={
        reducedMotion
          ? { duration: 0.3 }
          : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
      }
      style={{ boxShadow: "0 10px 25px -8px rgba(15,23,42,0.25)" }}
      className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white ${theme.gradient}`}
    >
      <Icon size={22} aria-hidden="true" />
    </motion.span>
  );
}

export default function WorkflowTimeline() {
  const reducedMotion = useReducedMotion();

  return (
    <section aria-label="How it works" className="px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="How It Works"
          title="Here's Exactly What Happens the Moment a Lead Reaches You"
          subtitle="No manual steps, no dropped handoffs — just one workflow running in the background. The second a lead comes in, they're qualified, logged, replied to, and booked, while you get notified and your dashboard updates itself. Six steps, zero manual work, running whether you're at your desk or asleep."
        />

        {/* Desktop: horizontal timeline */}
        <div className="relative mt-20 hidden lg:block">
          <div className="absolute left-0 right-0 top-7 h-px bg-foreground/10" />
          <motion.div
            aria-hidden="true"
            className="absolute left-0 right-0 top-7 h-px w-full origin-left"
            style={{ backgroundImage: LINE_GRADIENT_HORIZONTAL }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          />

          <motion.div
            variants={stepStagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-6 gap-4"
          >
            {WORKFLOW_STEPS.map((step, i) => (
              <motion.div key={step.label} variants={stepReveal} className="flex flex-col items-start">
                <StepIcon icon={step.icon} theme={STEP_THEMES[i]} reducedMotion={reducedMotion} />
                <h3 className="mt-5 font-heading text-sm font-semibold text-foreground">
                  {step.label}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">{step.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mobile: vertical timeline */}
        <motion.div
          variants={stepStagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="relative mt-16 flex flex-col gap-10 lg:hidden"
        >
          <div className="absolute left-7 top-0 bottom-0 w-px bg-foreground/10" />
          <motion.div
            aria-hidden="true"
            className="absolute left-7 top-0 w-px origin-top"
            style={{ backgroundImage: LINE_GRADIENT_VERTICAL, height: "100%" }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          />

          {WORKFLOW_STEPS.map((step, i) => (
            <motion.div key={step.label} variants={stepReveal} className="relative flex items-start gap-5">
              <StepIcon icon={step.icon} theme={STEP_THEMES[i]} reducedMotion={reducedMotion} />
              <div className="pt-2">
                <h3 className="font-heading text-base font-semibold text-foreground">
                  {step.label}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
