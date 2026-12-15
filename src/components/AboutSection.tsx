"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  QrCode,
  UserPlus,
} from "lucide-react";
import { SITE } from "@/data/site";
import { downloadVCard } from "@/lib/vcard";

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  onOpenQr: () => void;
}

export default function AboutSection({ onOpenQr }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".about-reveal", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Founder Identity */}
          <div className="about-reveal lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-400">
              ABOUT {SITE.brand}
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.04] text-zinc-50 sm:text-5xl lg:text-[3.5rem]">
              Work directly
              <br />
              with the <span className="italic text-gold-300">engineer.</span>
            </h2>

            {/* Founder Badge */}
            <div className="mt-8 flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-gold-400/35 bg-obsidian-850 font-sans text-lg font-bold tracking-wider text-gold-300">
                {SITE.monogram}
              </div>
              <div>
                <div className="text-base font-semibold text-zinc-100">
                  {SITE.founder}
                </div>
                <div className="text-xs text-zinc-400">{SITE.role}</div>
                <div className="mt-0.5 font-mono text-[11px] text-zinc-500">
                  {SITE.location}
                </div>
              </div>
            </div>

            {/* Instant Action Pills */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {SITE.whatsappNumber && (
                <a
                  href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
                    "Hi Gaurav, I saw GKLABS and would love to discuss a project."
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.09] bg-obsidian-850 px-3.5 py-2 text-xs text-zinc-300 transition-colors hover:border-gold-400/45 hover:text-gold-200"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-gold-400" />
                  <span>WhatsApp</span>
                </a>
              )}
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.09] bg-obsidian-850 px-3.5 py-2 text-xs text-zinc-300 transition-colors hover:border-gold-400/45 hover:text-gold-200"
              >
                <Mail className="h-3.5 w-3.5 text-gold-400" />
                <span>{SITE.email}</span>
              </a>
              <button
                type="button"
                onClick={downloadVCard}
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.09] bg-obsidian-850 px-3.5 py-2 text-xs text-zinc-300 transition-colors hover:border-gold-400/45 hover:text-gold-200"
              >
                <UserPlus className="h-3.5 w-3.5 text-gold-400" />
                <span>Save vCard</span>
              </button>
              <button
                type="button"
                onClick={onOpenQr}
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.09] bg-obsidian-850 px-3.5 py-2 text-xs text-zinc-300 transition-colors hover:border-gold-400/45 hover:text-gold-200"
              >
                <QrCode className="h-3.5 w-3.5 text-gold-400" />
                <span>Show QR</span>
              </button>
              <a
                href={SITE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.09] bg-obsidian-850 px-3.5 py-2 text-xs text-zinc-300 transition-colors hover:border-gold-400/45 hover:text-gold-200"
              >
                <Linkedin className="h-3.5 w-3.5 text-gold-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href={SITE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.09] bg-obsidian-850 px-3.5 py-2 text-xs text-zinc-300 transition-colors hover:border-gold-400/45 hover:text-gold-200"
              >
                <Github className="h-3.5 w-3.5 text-gold-400" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Bio + Metadata Card */}
          <div className="about-reveal lg:col-span-7">
            <p className="text-base leading-[1.75] text-zinc-200 sm:text-[17px]">
              I&apos;m {SITE.founder}, the founder of {SITE.brand}. Based in{" "}
              {SITE.location}, I partner directly with founders, local
              businesses, and agencies to architect and ship production software
              from the first sketch through cloud launch.
            </p>
            <p className="mt-4 text-sm leading-[1.75] text-zinc-400 sm:text-[15px]">
              Bring a messy spreadsheet, a rough product idea, or a scaling
              bottleneck. No account managers, no handoffs to junior contractors
              — you work directly with the senior engineer designing your
              architecture, AI workflows, and user interface.
            </p>

            {/* 2x2 Studio Metadata Card */}
            <div className="mt-8 grid grid-cols-1 gap-6 rounded-2xl border border-white/[0.08] bg-obsidian-900/90 p-6 sm:grid-cols-2 sm:p-7">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                  FOUNDER
                </div>
                <div className="mt-1.5 text-sm font-medium text-zinc-100">
                  {SITE.founder}
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                  LOCATION
                </div>
                <div className="mt-1.5 text-sm font-medium text-zinc-100">
                  {SITE.location} · Remote Worldwide
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                  CORE FOCUS
                </div>
                <div className="mt-1.5 text-sm font-medium text-zinc-100">
                  Web Apps, AI Co-Pilots, POS &amp; AWS Cloud
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                  COLLABORATION
                </div>
                <div className="mt-1.5 text-sm font-medium text-zinc-100">
                  Direct client builds &amp; confidential agency support
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
