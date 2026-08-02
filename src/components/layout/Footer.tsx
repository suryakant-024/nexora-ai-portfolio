"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, Globe, Users, Camera, Play, ArrowRight, type LucideIcon } from "lucide-react";
import { SITE_NAME, FOOTER_LINKS, SOCIAL_LINKS, CONTACT_INFO, type SocialIcon } from "@/lib/constants";

const SOCIAL_ICONS: Record<SocialIcon, LucideIcon> = {
  Globe,
  Users,
  Camera,
  Play,
};

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer aria-label="Site footer">
      <div className="border-t border-foreground/5">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-6">
            <div className="col-span-2 sm:col-span-3 lg:col-span-2">
              <Link href="/" className="font-heading text-lg font-semibold tracking-tight text-foreground">
                {SITE_NAME}
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
                AI-powered automation for lead generation, follow-ups, CRM,
                scheduling, and support — built so your business runs itself.
              </p>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="mt-6 flex max-w-sm items-center gap-2"
              >
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  placeholder="you@company.com"
                  autoComplete="email"
                  suppressHydrationWarning
                  className="glass w-full rounded-full px-4 py-2.5 text-sm text-foreground placeholder:text-muted-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-500 text-white transition-colors hover:bg-accent-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </form>

              <div className="mt-6 flex items-center gap-3">
                {SOCIAL_LINKS.map((social) => {
                  const Icon = SOCIAL_ICONS[social.icon];
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground/[0.05] text-muted transition-colors hover:bg-foreground/[0.1] hover:text-foreground"
                    >
                      <Icon size={15} aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>

            {Object.entries(FOOTER_LINKS).map(([title, links]) => (
              <div key={title}>
                <h3 className="text-sm font-medium text-foreground">{title}</h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-muted transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t border-foreground/5 pt-8 text-sm text-muted sm:flex-row sm:items-center sm:gap-8">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <Mail size={14} className="text-accent-300" aria-hidden="true" />
              <span>{CONTACT_INFO.email}</span>
            </a>
            <a
              href={`tel:${CONTACT_INFO.phoneHref}`}
              className="flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <Phone size={14} className="text-accent-300" aria-hidden="true" />
              <span>{CONTACT_INFO.phone}</span>
            </a>
            <span className="flex items-center gap-2">
              <MapPin size={14} className="text-accent-300" aria-hidden="true" /> {CONTACT_INFO.location}
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-foreground/5">
        <div className="mx-auto flex max-w-7xl flex-col-reverse items-center justify-between gap-4 px-6 py-6 text-xs text-muted-2 sm:flex-row lg:px-8">
          <p>© {currentYear} {SITE_NAME}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="transition-colors hover:text-foreground">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-foreground">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
