import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import OfferBar from "@/components/layout/OfferBar";
import { BookingModalProvider } from "@/components/booking/BookingModalProvider";
import { THEME_STORAGE_KEY } from "@/lib/constants";

const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('${THEME_STORAGE_KEY}');var t=(s==='dark'||s==='light')?s:'light';document.documentElement.setAttribute('data-theme',t);}catch(e){var m=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.setAttribute('data-theme',m?'dark':'light');}})();`;

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const SITE_URL = "https://suryakantautomation.com";
const SITE_TITLE = "Suryakant Automation — AI Automation Systems for Modern Businesses";
const SITE_DESCRIPTION =
  "We build AI-powered automation systems using AI and n8n that handle lead generation, follow-ups, WhatsApp communication, appointment scheduling, CRM management, reporting, and customer support.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s — Suryakant Automation",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "AI automation agency",
    "AI chatbots",
    "n8n automation",
    "lead generation automation",
    "WhatsApp automation",
    "CRM automation",
    "business process automation",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: SITE_TITLE,
    description:
      "Build AI systems that grow your business while you sleep — lead gen, follow-ups, WhatsApp, scheduling, CRM, and support automated with AI + n8n.",
    type: "website",
    url: SITE_URL,
    siteName: "Suryakant Automation",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description:
      "Build AI systems that grow your business while you sleep — lead gen, follow-ups, WhatsApp, scheduling, CRM, and support automated with AI + n8n.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      {/* suppressHydrationWarning: browser extensions (e.g. Grammarly, Dark Reader)
          inject attributes like data-gr-ext-installed onto <body> before React
          hydrates; this only ignores attribute diffs on this element, not its children. */}
      <body className="min-h-full flex flex-col bg-background" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <OfferBar />
        <BookingModalProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </BookingModalProvider>
      </body>
    </html>
  );
}
