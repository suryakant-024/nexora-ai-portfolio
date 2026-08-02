export const SITE_NAME = "Suryakant Automation";

export const THEME_STORAGE_KEY = "suryakant-theme";

export const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Services", href: "/#services" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Case Studies", href: "/#case-studies" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

export const TRUSTED_BY_LOGOS = [
  "Orbitals",
  "Northfield & Co",
  "Vantree",
  "Cobalt Labs",
  "Meridian Retail",
  "Fernwood Group",
  "Haven Analytics",
  "Ludic Studio",
] as const;

export type ServiceIcon =
  | "MessageSquare"
  | "Workflow"
  | "Users"
  | "MessageCircle"
  | "LayoutDashboard"
  | "BarChart3"
  | "CalendarCheck"
  | "Mail"
  | "Bot";

export const SERVICES: { icon: ServiceIcon; title: string; description: string; slug?: string }[] = [
  {
    icon: "MessageSquare",
    title: "AI Chatbots",
    description:
      "Conversational AI that qualifies leads, answers questions, and never sleeps.",
    slug: "ai-chatbots",
  },
  {
    icon: "Workflow",
    title: "Lead Automation",
    description:
      "Capture, score, and route leads automatically the moment they arrive.",
    slug: "lead-automation",
  },
  {
    icon: "Users",
    title: "CRM Automation",
    description:
      "Keep every contact, deal, and follow-up in sync without manual entry.",
    slug: "crm-automation",
  },
  {
    icon: "MessageCircle",
    title: "WhatsApp Automation",
    description:
      "Instant, on-brand WhatsApp replies and broadcast flows powered by AI.",
    slug: "whatsapp-automation",
  },
  {
    icon: "LayoutDashboard",
    title: "AI Dashboards",
    description:
      "Live, beautiful dashboards that turn raw activity into clear decisions.",
    slug: "ai-dashboards",
  },
  {
    icon: "BarChart3",
    title: "Business Intelligence",
    description:
      "Automated reporting pipelines that surface trends before they cost you.",
    slug: "business-intelligence",
  },
  {
    icon: "CalendarCheck",
    title: "Appointment Systems",
    description:
      "Self-scheduling booking flows that fill your calendar without the back-and-forth.",
    slug: "appointment-systems",
  },
  {
    icon: "Mail",
    title: "Email Automation",
    description:
      "Sequenced, personalized email flows that nurture leads on autopilot.",
    slug: "email-automation",
  },
  {
    icon: "Bot",
    title: "Custom AI Agents",
    description:
      "Purpose-built AI agents that handle your unique operational workflows.",
    slug: "custom-ai-agents",
  },
];

export interface ServiceDetail {
  slug: string;
  icon: ServiceIcon;
  title: string;
  subheading: string;
  paragraphs: string[];
  benefits: string[];
}

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  "ai-chatbots": {
    slug: "ai-chatbots",
    icon: "MessageSquare",
    title: "AI Chatbots",
    subheading:
      "Conversational AI that qualifies leads, answers questions, and works around the clock — so no inquiry ever goes unanswered.",
    paragraphs: [
      "Suryakant Automation chatbots handle the first — and often most repetitive — conversation with every visitor: answering FAQs, qualifying intent, and collecting the details your team needs, instantly and in your brand's voice.",
      "Most businesses lose leads simply because nobody was available to reply fast enough. A prospect who has to wait even a few minutes for a response is far more likely to look elsewhere. An AI chatbot closes that gap completely, engaging every visitor the moment they arrive, at 2pm or 2am.",
      "We design a chatbot trained on your business — your services, pricing structure, and common objections — then connect it to your website, WhatsApp, or both. Conversations are logged automatically to your CRM, and anything the AI can't resolve is escalated to your team with full context, so nothing falls through the cracks.",
    ],
    benefits: [
      "Instant, on-brand replies to every visitor, 24/7",
      "Automatically qualifies and scores leads before they reach your team",
      "Connects to WhatsApp, your website, or both from one system",
      "Every conversation logged to your CRM with zero manual entry",
    ],
  },
  "lead-automation": {
    slug: "lead-automation",
    icon: "Workflow",
    title: "Lead Automation",
    subheading:
      "Capture, score, and route every lead automatically — the moment they arrive, not hours later.",
    paragraphs: [
      "Lead Automation captures inquiries from every channel — your website, ads, WhatsApp, email — and instantly scores and routes them to the right person or workflow, with zero manual triage.",
      "When leads sit in a shared inbox or spreadsheet waiting to be sorted, the best ones cool off right alongside the worst. Sales teams waste time chasing unqualified contacts while high-intent leads slip through simply because nobody got to them first.",
      "We connect your forms, ad platforms, and messaging channels into a single automated pipeline. Every new lead is scored against your criteria, tagged with its source, and routed instantly — to a rep, a follow-up sequence, or a booking link — with the full context already attached.",
    ],
    benefits: [
      "Every lead captured and scored the instant it arrives",
      "Automatic routing to the right person or workflow",
      "No more manual sorting through inboxes or spreadsheets",
      "Full source and context tracking on every lead",
    ],
  },
  "crm-automation": {
    slug: "crm-automation",
    icon: "Users",
    title: "CRM Automation",
    subheading:
      "Keep every contact, deal, and follow-up in sync — without a single manual entry.",
    paragraphs: [
      "CRM Automation keeps your customer records, deal stages, and follow-up tasks updated automatically as conversations happen — across email, chat, and calls — so your CRM finally reflects reality.",
      "A CRM is only useful if it's kept up to date, but manual data entry is the first thing busy teams skip. The result is stale records, missed follow-ups, and deals that quietly go cold because nobody remembered to log the last conversation.",
      "We connect your CRM directly to the tools your team already uses. New contacts, updated deal stages, and follow-up reminders are created automatically from real activity, so your pipeline stays accurate without anyone having to think about data entry.",
    ],
    benefits: [
      "Contacts and deal stages update automatically from real activity",
      "Automated follow-up reminders before a deal goes cold",
      "One accurate, always-current view your whole team can trust",
      "Zero manual data entry required",
    ],
  },
  "whatsapp-automation": {
    slug: "whatsapp-automation",
    icon: "MessageCircle",
    title: "WhatsApp Automation",
    subheading:
      "Instant, on-brand WhatsApp replies and broadcast flows — powered by AI, not a rota of staff.",
    paragraphs: [
      "WhatsApp Automation handles incoming messages the moment they land — answering common questions, confirming bookings, and qualifying leads directly inside the conversation your customers already prefer.",
      "WhatsApp is now the first place many customers reach out, but most businesses still treat it like email — checked a few times a day, if at all. Every unanswered message is a customer who may not message back.",
      "We build a WhatsApp Business flow trained on your business, connected to your CRM and calendar, so replies go out in seconds, appointments get booked directly in the chat, and anything sensitive is handed to a human with full context.",
    ],
    benefits: [
      "Replies sent within seconds, any time of day",
      "Bookings and FAQs resolved directly inside WhatsApp",
      "Every conversation synced automatically to your CRM",
      "Seamless handoff to your team when it matters",
    ],
  },
  "ai-dashboards": {
    slug: "ai-dashboards",
    icon: "LayoutDashboard",
    title: "AI Dashboards",
    subheading:
      "Live, beautiful dashboards that turn raw activity into clear decisions — no spreadsheets required.",
    paragraphs: [
      "AI Dashboards pull data from every system you run — CRM, calendar, marketing, support — into a single live view, so you can see exactly how your business is performing without asking anyone to pull a report.",
      "Most founders and managers make decisions on gut feel because the real numbers are scattered across five different tools, updated at different times, in different formats. By the time a report is built, it's already out of date.",
      "We connect your existing tools into one automated dashboard, refreshed in real time. You get the metrics that actually matter to your business, presented clearly, with anomalies and trends flagged automatically.",
    ],
    benefits: [
      "One live view across every tool you already use",
      "Real-time metrics, always up to date",
      "Trends and anomalies flagged automatically",
      "No manual report-building, ever",
    ],
  },
  "business-intelligence": {
    slug: "business-intelligence",
    icon: "BarChart3",
    title: "Business Intelligence",
    subheading:
      "Automated reporting pipelines that surface trends before they cost you.",
    paragraphs: [
      "Business Intelligence automation turns your raw operational data into scheduled, ready-to-read reports — revenue, pipeline, response times, churn — delivered automatically, on the cadence your team needs.",
      "By the time most businesses notice a problem — a slipping close rate, a spike in churn, a stalling channel — it's already weeks-old news, because reporting happens manually and infrequently. Small negative trends compound before anyone catches them.",
      "We build automated pipelines that pull from your CRM, finance, and support tools, calculate the metrics that matter, and deliver clear reports to your inbox or a shared dashboard on schedule — so trends are visible while there's still time to act.",
    ],
    benefits: [
      "Reports generated and delivered automatically, on schedule",
      "Metrics pulled live from every connected system",
      "Early warning on negative trends, not after the fact",
      "Shareable dashboards instead of static slide decks",
    ],
  },
  "appointment-systems": {
    slug: "appointment-systems",
    icon: "CalendarCheck",
    title: "Appointment Systems",
    subheading:
      "Self-serve booking flows that fill your calendar — without the back-and-forth.",
    paragraphs: [
      "Appointment Systems let prospects and customers book directly into your real-time availability — no emails, no phone tag — with automatic reminders that keep no-shows to a minimum.",
      "Every scheduling email is a chance for a prospect to lose interest, and every missed call is a booking that might not happen at all. Manual scheduling doesn't just waste time — it quietly costs revenue.",
      "We set up a booking flow connected directly to your calendar, so availability is always accurate. Confirmations and reminders go out automatically by email or WhatsApp, and every booking syncs straight to your CRM.",
    ],
    benefits: [
      "Self-serve booking links that respect real-time availability",
      "Automatic reminders that cut no-shows dramatically",
      "Calendar, CRM, and reminders stay perfectly in sync",
      "No more back-and-forth just to find a time",
    ],
  },
  "email-automation": {
    slug: "email-automation",
    icon: "Mail",
    title: "Email Automation",
    subheading:
      "Sequenced, personalized email flows that nurture leads on autopilot.",
    paragraphs: [
      "Email Automation sends the right message to the right lead at the right moment — welcome sequences, follow-ups, re-engagement — personalized to each contact, without anyone manually hitting send.",
      "Most leads aren't ready to buy the first time they hear from you, but without a consistent follow-up system, they're simply forgotten. Manual email follow-up is inconsistent at best and nonexistent at worst.",
      "We design email sequences mapped to your customer journey and connect them to your CRM, so every lead automatically enters the right flow based on their behavior — and drops out the moment they book a call or make a purchase.",
    ],
    benefits: [
      "Personalized sequences that nurture leads automatically",
      "Triggered by real behavior, not a fixed schedule",
      "Consistent follow-up with zero manual sending",
      "Fully synced with your CRM and pipeline stages",
    ],
  },
  "custom-ai-agents": {
    slug: "custom-ai-agents",
    icon: "Bot",
    title: "Custom AI Agents",
    subheading:
      "Purpose-built AI agents that handle your unique operational workflows.",
    paragraphs: [
      "Custom AI Agents are built around a specific, repetitive workflow unique to your business — anything from document processing to internal approvals to customer-specific support flows — so your team stops doing it by hand.",
      "Off-the-shelf automation tools cover the common cases, but every business has its own operational quirks that don't fit a template. Those workflows usually stay manual simply because nothing built for them exists.",
      "We start by mapping your specific process, then design and deploy an AI agent that handles it end-to-end — integrated with the tools you already use, and refined based on real usage until it runs reliably with minimal oversight.",
    ],
    benefits: [
      "Built around your specific workflow, not a generic template",
      "Integrates with the tools and systems you already use",
      "Handles repetitive, specialized tasks end-to-end",
      "Refined over time based on real usage",
    ],
  },
};

export type TimelineIcon =
  | "Inbox"
  | "Sparkles"
  | "Users"
  | "MessageCircle"
  | "BellRing"
  | "LayoutDashboard";

export const WORKFLOW_STEPS: { icon: TimelineIcon; label: string; description: string }[] = [
  {
    icon: "Inbox",
    label: "Lead Submitted",
    description: "A prospect fills a form, messages, or calls in — captured instantly.",
  },
  {
    icon: "Sparkles",
    label: "AI Qualification",
    description: "AI reads intent, scores the lead, and decides the next best action.",
  },
  {
    icon: "Users",
    label: "CRM Updated",
    description: "Contact, source, and status are logged with zero manual entry.",
  },
  {
    icon: "MessageCircle",
    label: "WhatsApp Sent",
    description: "A personalized reply goes out on WhatsApp within seconds.",
  },
  {
    icon: "BellRing",
    label: "Owner Notified",
    description: "You get a real-time alert the moment it matters — not a digest.",
  },
  {
    icon: "LayoutDashboard",
    label: "Dashboard Updated",
    description: "Every metric refreshes live, ready whenever you check in.",
  },
];

export const COMPARISON_ROWS = [
  {
    label: "Lead follow-up",
    traditional: "Manual, often delayed by hours or days",
    automated: "Instant AI follow-up within seconds",
  },
  {
    label: "Availability",
    traditional: "Business hours only",
    automated: "24/7, every day of the year",
  },
  {
    label: "Lead tracking",
    traditional: "Spreadsheets and missed leads",
    automated: "Zero missed leads, centralized CRM",
  },
  {
    label: "Reporting",
    traditional: "Manual reports, built by hand weekly",
    automated: "Live dashboards, always up to date",
  },
  {
    label: "Scheduling",
    traditional: "Back-and-forth emails and calls",
    automated: "Self-serve booking, synced instantly",
  },
  {
    label: "Scaling up",
    traditional: "Requires hiring more staff",
    automated: "Scales instantly with zero added headcount",
  },
] as const;

export const CASE_STUDIES = [
  {
    company: "BrightPath Dental",
    industry: "Healthcare",
    summary:
      "Automated patient follow-ups and appointment reminders across two clinic locations.",
    metrics: [
      { value: 92, suffix: "%", label: "Faster response time" },
      { value: 140, prefix: "+", label: "Leads recovered / month" },
      { value: 28000, prefix: "$", label: "Revenue recovered" },
    ],
  },
  {
    company: "Solace Home Services",
    industry: "Home Services",
    summary:
      "Replaced manual scheduling and missed calls with AI-driven booking and dispatch.",
    metrics: [
      { value: 65, prefix: "+", suffix: "%", label: "Appointments booked" },
      { value: 15, suffix: "hrs", label: "Saved per week" },
      { value: 90, suffix: "%", label: "Fewer missed calls" },
    ],
  },
  {
    company: "Kepler Fitness Studios",
    industry: "Fitness & Wellness",
    summary:
      "Deployed an AI concierge to handle inquiries, trials, and membership renewals.",
    metrics: [
      { value: 38, prefix: "+", suffix: "%", label: "Member sign-ups" },
      { value: 3, suffix: "s", label: "Avg. response time" },
      { value: 22, suffix: "%", label: "Lower churn" },
    ],
  },
] as const;

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  /** Optional client photo path (e.g. "/testimonials/alina-torres.jpg"). Falls back to an initials avatar when omitted. */
  avatar?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Alina Torres",
    role: "Founder, Northfield & Co",
    quote:
      "Suryakant Automation took over our follow-ups completely. Leads that used to sit in an inbox for days now get a reply in seconds.",
  },
  {
    name: "Marcus Webb",
    role: "Operations Lead, Cobalt Labs",
    quote:
      "The dashboard alone changed how we run the business. We finally see everything in one place, in real time.",
  },
  {
    name: "Priya Shah",
    role: "Owner, Vantree Wellness",
    quote:
      "Our booking flow used to be a dozen back-and-forth messages. Now clients just pick a time and it's done.",
  },
  {
    name: "Daniel Okoye",
    role: "GM, Fernwood Group",
    quote:
      "Response time dropped from hours to seconds. Our close rate on inbound leads has never been higher.",
  },
  {
    name: "Elena Vasquez",
    role: "Director, Haven Analytics",
    quote:
      "Setup was fast and the team clearly understood our workflow. It felt like they'd built this exact system before.",
  },
  {
    name: "Tomás Reyes",
    role: "Founder, Ludic Studio",
    quote:
      "We recovered leads we didn't even know we were losing. The AI catches things a busy team simply can't.",
  },
];

export const FAQS = [
  {
    question: "How long does setup take?",
    answer:
      "Most clients are fully live within 1–2 weeks. Simple chatbot and WhatsApp flows can launch in days; deeper CRM and custom-agent builds take a bit longer depending on scope.",
  },
  {
    question: "What tools do you integrate with?",
    answer:
      "We connect with the CRMs, calendars, and messaging platforms you already use — including HubSpot, Salesforce, Google Calendar, and WhatsApp Business — plus custom integrations via API where needed.",
  },
  {
    question: "Will this work with our existing CRM?",
    answer:
      "In most cases, yes. We build directly on top of your current CRM rather than replacing it, so your team keeps working in the tools they already know.",
  },
  {
    question: "Do we need technical staff to maintain it?",
    answer:
      "No. We handle setup, monitoring, and ongoing maintenance as part of your plan, so your team can focus on running the business, not the automation.",
  },
  {
    question: "How does pricing work?",
    answer:
      "Plans scale with lead volume and workflow complexity. Most businesses start on Starter or Growth and upgrade as automation needs expand — Enterprise pricing is scoped to your specific requirements.",
  },
  {
    question: "Is there a contract, or can we cancel anytime?",
    answer:
      "Plans are billed monthly with no long-term lock-in after the initial onboarding period. You can upgrade, downgrade, or cancel whenever you need to.",
  },
  {
    question: "How do you handle data security?",
    answer:
      "All data is encrypted in transit and at rest, access is role-restricted, and we follow standard data-protection best practices across every integration we build.",
  },
  {
    question: "What kind of support do we get?",
    answer:
      "Every plan includes email support, with priority chat support and a dedicated point of contact on Growth and Enterprise plans.",
  },
] as const;

export const FOOTER_LINKS = {
  Services: [
    { label: "AI Chatbots", href: "/services/ai-chatbots" },
    { label: "Lead Automation", href: "/services/lead-automation" },
    { label: "CRM Automation", href: "/services/crm-automation" },
    { label: "WhatsApp Automation", href: "/services/whatsapp-automation" },
  ],
  Solutions: [
    { label: "Lead Response", href: "/#solutions" },
    { label: "Pipeline Management", href: "/#solutions" },
    { label: "Automated Reporting", href: "/#solutions" },
    { label: "Smart Scheduling", href: "/#solutions" },
  ],
  Resources: [
    { label: "Case Studies", href: "/#case-studies" },
    { label: "Blog", href: "#" },
    { label: "Documentation", href: "#" },
    { label: "Help Center", href: "#" },
  ],
  Company: [
    { label: "About", href: "/#about" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "/#contact" },
    { label: "Privacy Policy", href: "#" },
  ],
} as const;

export type SocialIcon = "Globe" | "Users" | "Camera" | "Play";

export const SOCIAL_LINKS: { icon: SocialIcon; href: string; label: string }[] = [
  { icon: "Globe", href: "#", label: "Twitter / X" },
  { icon: "Users", href: "#", label: "LinkedIn" },
  { icon: "Camera", href: "#", label: "Instagram" },
  { icon: "Play", href: "#", label: "YouTube" },
];

export const CONTACT_INFO = {
  email: "jnvsuryakant@gmail.com",
  phone: "+91 98011 14191",
  phoneHref: "+919801114191",
  location: "Remote-first · Serving clients worldwide",
};

export const FEATURE_SECTIONS = [
  {
    id: "lead-response",
    eyebrow: "The Problem",
    heading: "A Slow Reply Is a Lost Sale",
    body: "Leads go cold in minutes. By the time your team gets to the inbox, the prospect has already messaged a competitor who answered first. Our AI replies to every new lead in seconds — on WhatsApp or web chat — qualifies them, logs the conversation to your CRM, and only pulls in a human when it genuinely needs one.",
    bullets: [
      "AI replies to new leads in seconds, on WhatsApp or web chat",
      "Every conversation logged automatically to your CRM",
      "Escalates to a human only when it truly needs one",
    ],
    visual: "chat",
  },
  {
    id: "pipeline-leaks",
    eyebrow: "The Problem",
    heading: "Every Lead You Forget to Follow Up Is Revenue You Gave Away",
    body: "Spreadsheets and sticky notes don't scale. Without one source of truth, follow-ups get missed and deals quietly die in the pipeline. We put every lead into the right stage automatically, trigger follow-up reminders before a deal goes cold, and give your whole team one CRM view they can actually trust.",
    bullets: [
      "Every lead automatically enters the right pipeline stage",
      "Automated follow-up reminders before a deal goes cold",
      "One CRM view your whole team can trust",
    ],
    visual: "crm",
  },
  {
    id: "reporting-hours",
    eyebrow: "The Problem",
    heading: "Stop Losing a Full Afternoon to Building Reports",
    body: "Pulling numbers from five different tools to build a Friday report is a full afternoon gone — time that should go toward growth, not spreadsheets. Your reports generate themselves, on schedule, with metrics pulled live from every system you use. Shareable dashboards instead of static slide decks, ready whenever you check in.",
    bullets: [
      "Reports generate automatically, on schedule, every week",
      "Metrics pulled live from every connected system",
      "Shareable dashboards instead of static slide decks",
    ],
    visual: "report",
  },
  {
    id: "scheduling-friction",
    eyebrow: "The Problem",
    heading: "Every \"Does Tuesday Work?\" Email Is a Chance to Lose the Booking",
    body: "The back-and-forth of scheduling is where prospects lose interest and book with someone easier to deal with. We replace it with self-serve booking links that respect your real-time availability, automatic reminders that cut no-shows, and a calendar that stays perfectly in sync with your CRM.",
    bullets: [
      "Self-serve booking links that respect real-time availability",
      "Automatic reminders that cut no-shows dramatically",
      "Calendar, CRM, and reminders stay perfectly in sync",
    ],
    visual: "schedule",
  },
] as const;
