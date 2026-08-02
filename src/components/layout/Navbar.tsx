"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { NAV_LINKS, SITE_NAME } from "@/lib/constants";
import { useScrolled } from "@/lib/hooks";
import { buttonClasses } from "@/components/ui/Button";
import MobileMenu from "@/components/layout/MobileMenu";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { useBookingModal } from "@/components/booking/BookingModalProvider";

export default function Navbar() {
  const scrolled = useScrolled(24);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { openBookingModal } = useBookingModal();

  return (
    <header
      style={{
        top: "var(--offer-bar-h, 0px)",
        backgroundColor: scrolled ? "var(--color-header-glass-strong)" : "var(--color-header-glass)",
      }}
      className={`fixed inset-x-0 z-40 border-b border-foreground/10 backdrop-blur-xl transition-[background-color,box-shadow,top] duration-300 ${
        scrolled
          ? "shadow-[0_10px_35px_-14px_var(--shadow-float)]"
          : "shadow-[0_4px_20px_-16px_var(--shadow-float)]"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link
          href="/"
          className="font-heading text-lg font-semibold tracking-tight text-foreground"
        >
          {SITE_NAME}
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative text-sm text-muted transition-colors hover:text-foreground"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent-400 transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 lg:gap-4">
          <ThemeToggle />

          <div className="hidden lg:block">
            <button
              type="button"
              onClick={openBookingModal}
              className={buttonClasses("cta", "!px-5 !py-2")}
            >
              Book Discovery Call
            </button>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="rounded-full p-2 text-foreground lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400"
          >
            <Menu size={24} aria-hidden="true" />
          </button>
        </div>
      </div>

      <MobileMenu
        open={menuOpen}
        onClose={() => {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }}
      />
    </header>
  );
}
