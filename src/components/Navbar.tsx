"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, QrCode, X } from "lucide-react";
import MagneticWrap from "./MagneticWrap";

interface NavbarProps {
  onOpenQr: () => void;
}

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "For agencies", href: "#partners" },
];

export function GkMonogram({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Sharp architectural gold GK geometric mark (no outer box) */}
      <path
        d="M14.5 4H7.2L2 16L7.2 28H16V15.5H10.5V19.2H12.2V24.2H9.6L6.2 16L9.6 7.8H14.5V4Z"
        fill="#D6B272"
      />
      <path
        d="M19.5 4H23.4V14.3L30.2 4H34.8L27.1 15.2L35 28H30.3L23.4 16.9V28H19.5V4Z"
        fill="#E4C88B"
      />
    </svg>
  );
}

export default function Navbar({ onOpenQr }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-obsidian-950/90 backdrop-blur-md">
      <div className="mx-auto flex h-[82px] w-full items-center justify-between px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Brand: Bold geometric gold mark + clean spaced uppercase wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-3.5 focus:outline-none"
          aria-label="GKLABS Home"
        >
          <GkMonogram className="h-[26px] w-[30px] transition-transform duration-300 group-hover:scale-105" />
          <span className="font-sans text-[15px] font-semibold tracking-[0.28em] text-white">
            GKLABS
          </span>
        </a>

        {/* Desktop Nav: Clean 4-link editorial rhythm */}
        <nav className="hidden items-center gap-10 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-[14px] font-normal tracking-[0.01em] text-zinc-300 transition-colors duration-200 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-gold-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions: Minimal bare QR icon + sleek gold-bordered pill */}
        <div className="hidden items-center gap-5 md:flex">
          <button
            type="button"
            onClick={onOpenQr}
            title="Show digital business card QR"
            aria-label="Show QR business card"
            className="text-zinc-400 transition-colors duration-200 hover:text-gold-300 focus:outline-none"
          >
            <QrCode className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </button>
          <MagneticWrap strength={0.18}>
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 rounded-full border border-gold-400/55 bg-transparent px-6 py-2.5 text-[13.5px] font-medium text-zinc-100 transition-all duration-300 hover:border-gold-300 hover:bg-gold-400/10 hover:text-gold-200"
            >
              <span>Start a project</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-gold-300" />
            </a>
          </MagneticWrap>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={onOpenQr}
            aria-label="Show QR business card"
            className="p-1.5 text-zinc-300 hover:text-gold-300"
          >
            <QrCode className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] text-zinc-200"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.06] bg-obsidian-950/95 px-6 py-6 backdrop-blur-xl md:hidden">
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
