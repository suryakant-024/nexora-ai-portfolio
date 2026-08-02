"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/motion";

const leads = [
  {
    name: "Sofia Marin",
    source: "WhatsApp",
    status: "Hot",
    color: "bg-danger/20 text-danger",
    avatarColor: "bg-danger",
  },
  {
    name: "Ken Okafor",
    source: "Website Chat",
    status: "Warm",
    color: "bg-warning/20 text-warning",
    avatarColor: "bg-warning",
  },
  {
    name: "Ines Dubois",
    source: "Email",
    status: "New",
    color: "bg-info/20 text-info",
    avatarColor: "bg-info",
  },
  {
    name: "Marcus Lee",
    source: "Referral",
    status: "Booked",
    color: "bg-success/20 text-success",
    avatarColor: "bg-success",
  },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function LeadTrackerWidget() {
  return (
    <motion.div
      variants={staggerContainer(0.08)}
      className="glass rounded-2xl p-5"
    >
      <p className="text-sm font-medium text-foreground">Live Lead Tracker</p>
      <div className="mt-4 flex flex-col gap-2">
        {leads.map((lead) => (
          <motion.div
            key={lead.name}
            variants={fadeUp}
            className="flex items-center justify-between rounded-xl bg-foreground/[0.04] px-3.5 py-2.5"
          >
            <div className="flex items-center gap-3">
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white ${lead.avatarColor}`}
              >
                {initials(lead.name)}
              </span>
              <div>
                <p className="text-sm text-foreground">{lead.name}</p>
                <p className="text-[11px] text-muted">{lead.source}</p>
              </div>
            </div>
            <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${lead.color}`}>
              {lead.status}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
