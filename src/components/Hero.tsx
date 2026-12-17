"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HERO_PILLARS, PROOF_METRICS, SITE } from "@/data/site";
import MagneticWrap from "./MagneticWrap";

const HeroSculpture = dynamic(() => import("./HeroSculpture"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[340px] w-full items-center justify-center sm:h-[430px] lg:h-[500px]">
      <div className="h-56 w-56 animate-pulse rounded-full border border-gold-400/20 bg-gold-radial" />
    </div>
  ),
});

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".hero-reveal", {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });
    },
    { scope: heroRef }
  );

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden border-b border-white/[0.06] pb-16 pt-12 sm:pb-24 sm:pt-20"
    >
      {/* Subtle top ambient gold spotlight */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-gold-400/[0.04] blur-3xl"
        aria-hidden="true"
      />
      <div className="mx-auto flex min-h-[calc(100vh-110px)] w-full flex-col justify-center px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="hero-reveal editorial-eyebrow mb-6">
              {SITE.tagline}
            </div>

            <h1 className="hero-reveal font-serif text-[3.5rem] leading-[0.95] tracking-[-0.02em] text-zinc-50 sm:text-[5rem] lg:text-[6.25rem] xl:text-[7.25rem]">
              You imagine it.
              <br />
              <span className="italic text-gold-300">I engineer it.</span>
            </h1>

            <p className="hero-reveal mt-6 max-w-xl text-base leading-[1.7] text-zinc-300/90 sm:text-lg lg:text-[1.125rem]">
              Custom B2B web applications, POS systems, and AI co-pilots—alongside
              high-converting D2C storefronts and community platforms, engineered
              from idea to production.
            </p>

            <div className="hero-reveal mt-9 flex flex-wrap items-center gap-6">
              <MagneticWrap>
                <a href="#contact" className="gold-pill-btn">
                  <span>Discuss a project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </MagneticWrap>
              <a
                href="#work"
                className="group inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition-colors hover:text-gold-300"
              >
                <span>Explore selected work</span>
                <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
            </div>

            {/* 4 Capability Pillars */}
            <div className="hero-reveal mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/[0.08] pt-7 sm:grid-cols-4">
              {HERO_PILLARS.map((pillar) => (
                <div key={pillar.title}>
                  <p className="text-[13px] font-semibold tracking-tight text-zinc-100">
                    {pillar.title}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">{pillar.subtitle}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 3D Sculpture */}
          <div className="hero-reveal lg:col-span-6 xl:col-span-6">
            <HeroSculpture />
          </div>
        </div>

        {/* Hybrid Production Proof Strip */}
        <div className="hero-reveal mt-14 grid grid-cols-2 gap-5 rounded-2xl border border-white/[0.08] bg-obsidian-900/85 p-6 shadow-[0_12px_40px_rgba(0,0,0,0.35)] sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-white/[0.08] sm:p-8">
          {PROOF_METRICS.map((metric) => (
            <div key={metric.label} className="sm:px-7 first:sm:pl-2 last:sm:pr-2">
              <div className="font-serif text-3xl tracking-tight text-gold-300 sm:text-4xl lg:text-[2.6rem]">
                {metric.value}
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-zinc-400">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
