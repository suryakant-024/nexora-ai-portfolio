"use client";

import { motion } from "framer-motion";
import { DollarSign, Users, CalendarCheck, Zap, Bell, TrendingUp, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import KpiCard from "@/components/dashboard/KpiCard";
import AreaChart from "@/components/dashboard/AreaChart";
import LeadTrackerWidget from "@/components/dashboard/LeadTrackerWidget";
import { staggerContainer, fadeUp } from "@/lib/motion";

const channelBars = [
  { label: "WhatsApp", value: 82, barClass: "bg-success" },
  { label: "Web Chat", value: 64, barClass: "bg-info" },
  { label: "Email", value: 48, barClass: "bg-warning" },
  { label: "Referral", value: 36, barClass: "bg-accent-500" },
];

export default function DashboardShowcase() {
  return (
    <section aria-label="Dashboard showcase" className="px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Live Dashboard"
          title="Finally, See Your Whole Business in One Place"
          subtitle="When your data lives in five different tools, you never get the full picture — and you make decisions half-blind. Suryakant Automation pulls every lead, conversation, and booking into one live dashboard that updates itself. Revenue, response times, appointments, and where your best leads come from — all in real time, no spreadsheets required."
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="glass-strong mt-16 rounded-3xl p-6 sm:p-8"
        >
          {/* KPI row */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <KpiCard
              icon={DollarSign}
              label="Revenue this month"
              value={128400}
              prefix="$"
              trend="+18.2%"
              sparklineData={[30, 34, 32, 40, 45, 42, 50, 58, 55, 64]}
              sparklineVariant="area"
              color="green"
            />
            <KpiCard
              icon={Users}
              label="Leads captured"
              value={1204}
              trend="+34%"
              sparklineData={[40, 55, 48, 62, 58, 70, 65]}
              sparklineVariant="bar"
              color="blue"
            />
            <KpiCard
              icon={CalendarCheck}
              label="Appointments booked"
              value={312}
              trend="+12%"
              sparklineData={[18, 22, 20, 26, 24, 30, 34]}
              sparklineVariant="line"
              color="violet"
            />
            <KpiCard
              icon={Zap}
              label="Avg. response time"
              value={2.4}
              suffix="s"
              decimals={1}
              trend="-46%"
              sparklineData={[42, 38, 40, 33, 30, 26, 22]}
              sparklineVariant="line"
              color="amber"
            />
          </div>

          {/* Charts row */}
          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <motion.div variants={fadeUp} className="glass relative overflow-hidden rounded-2xl border-t-2 border-success/50 p-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-success/10 via-transparent to-transparent"
              />
              <div className="relative z-10">
                <p className="text-sm font-medium text-foreground">Revenue Trend</p>
                <p className="text-xs text-muted">Last 10 weeks</p>
                <div className="mt-4">
                  <AreaChart color="var(--color-success)" />
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="glass rounded-2xl p-5">
              <p className="text-sm font-medium text-foreground">Leads by Channel</p>
              <p className="text-xs text-muted">This month</p>
              <div className="mt-6 flex flex-col gap-3">
                {channelBars.map((bar) => (
                  <div key={bar.label}>
                    <div className="mb-1.5 flex items-center justify-between text-xs text-muted">
                      <span>{bar.label}</span>
                      <span>{bar.value}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-foreground/[0.06]">
                      <motion.div
                        className={`h-full rounded-full ${bar.barClass}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${bar.value}%` }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Widgets row */}
          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <LeadTrackerWidget />

            <motion.div
              variants={fadeUp}
              className="glass relative flex flex-col justify-center overflow-hidden rounded-2xl border-l-4 border-accent-500 p-5"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent-500/15 via-accent-400/5 to-transparent"
              />
              <Sparkles
                aria-hidden="true"
                size={104}
                strokeWidth={1}
                className="pointer-events-none absolute -bottom-5 -right-5 text-accent-500/10"
              />

              <div className="relative z-10">
                <div className="flex items-center gap-3 text-sm font-semibold text-foreground">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-500 text-white shadow-[0_10px_25px_-8px_var(--color-accent-glow)]">
                    <Bell size={20} aria-hidden="true" />
                  </span>
                  AI Insight
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Response speed is up 3x this week. Following up with WhatsApp
                  leads within 2 minutes is recovering an estimated 12 cold
                  leads per day — consider extending the same flow to email.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-500/12 px-3 py-1.5 text-xs font-semibold text-accent-600">
                    <TrendingUp size={12} aria-hidden="true" />
                    3x response speed
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-500/12 px-3 py-1.5 text-xs font-semibold text-accent-600">
                    <Users size={12} aria-hidden="true" />
                    12 cold leads/day recovered
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
