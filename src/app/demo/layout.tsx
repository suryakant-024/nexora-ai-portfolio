import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Demo | Nexora AI",
  description:
    "See Nexora AI in action with a concise demo of AI automation for lead follow-up, booking, CRM, and reporting.",
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
