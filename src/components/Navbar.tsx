"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, QrCode, X } from "lucide-react";
import { SITE } from "@/data/site";

interface NavbarProps {
  onOpenQr: () => void;
}

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export function GkMonogram({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        rx="8"
        stroke="#D6B272"
        strokeWidth="1.4"
        strokeOpacity="0.65"
      />
      <path
        d="M16.5 11.5H11.5V24.5H16.5V18.5H14"
        stroke="#E4C88B"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 11.5V24.5M20 18L25.5 11.5M21.8 16.5L26 24.5"
        stroke="#D6B272"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Navbar({ onOpenQr }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-obsidian-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] w-full items-center justify-between px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="GKLABS Home"
        >
          <GkMonogram className="h-8 w-8 transition-transform duration-300 group-hover:scale-105" />
          <span className="font-sans text-sm font-semibold tracking-[0.24em] text-zinc-100">
            {SITE.brand}
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-[13.5px] font-medium tracking-[0.02em] text-zinc-400 transition-colors duration-200 hover:text-zinc-100 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-gold-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={onOpenQr}
            title="Show digital business card QR"
            aria-label="Show QR business card"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-obsidian-850/70 text-zinc-400 transition-colors hover:border-gold-400/50 hover:text-gold-300"
          >
            <QrCode className="h-4 w-4" />
          </button>
          <a href="#contact" className="outline-pill-btn">
            <span>Start a project</span>
            <ArrowUpRight className="h-4 w-4 text-gold-400" />
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onOpenQr}
            aria-label="Show QR business card"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] text-zinc-300"
          >
            <QrCode className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] text-zinc-200"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.06] bg-obsidian-950/95 px-5 py-6 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-base text-zinc-300 transition-colors hover:text-gold-300"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="gold-pill-btn mt-2 w-full"
            >
              <span>Start a project</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
