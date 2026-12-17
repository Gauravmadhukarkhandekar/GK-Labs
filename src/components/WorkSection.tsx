"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowUpRight,
  Bot,
  Camera,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  QrCode,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { CASE_STUDIES, CaseStudy } from "@/data/site";
import CaseStudyModal from "./CaseStudyModal";

gsap.registerPlugin(ScrollTrigger);

function CaseStudyVisual({ study }: { study: CaseStudy }) {
  if (study.gallery && study.gallery.length > 0) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/[0.12] bg-[#060608] shadow-2xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={study.gallery[0].src}
          alt={`${study.title} — ${study.gallery[0].label}`}
          className="h-full w-full object-contain contrast-[1.03] saturate-[1.04]"
        />
      </div>
    );
  }

  if (study.previewType === "bow") {
    return (
      <div className="w-full rounded-xl border border-white/10 bg-[#0A0A0D] p-4 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/[0.07] pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-gold-400/70" />
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
              beatsofwa.org · Admin Co-Pilot
            </span>
          </div>
          <span className="rounded bg-gold-400/15 px-1.5 py-0.5 font-mono text-[9px] text-gold-300">
            LIVE · 50K+
          </span>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-gold-400/20 bg-gold-400/[0.05] px-2.5 py-2">
          <Bot className="h-3.5 w-3.5 shrink-0 text-gold-300" />
          <p className="truncate font-mono text-[10px] text-zinc-300">
            “Show volunteer hours by event &amp; approve 12 payouts”
          </p>
        </div>
        <div className="mt-2.5 flex items-center justify-between text-[10px] text-zinc-500">
          <span className="inline-flex items-center gap-1">
            <Camera className="h-3 w-3 text-gold-400/80" /> AWS Rekognition
          </span>
          <span>13 Bedrock Tools</span>
        </div>
      </div>
    );
  }

  if (study.previewType === "pos") {
    return (
      <div className="w-full rounded-xl border border-white/10 bg-[#0A0E0D] p-4 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/[0.07] pb-2.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
            Hospitality POS · Stock Engine
          </span>
          <span className="rounded bg-emerald-400/15 px-1.5 py-0.5 font-mono text-[9px] text-emerald-300">
            -30% ERRORS
          </span>
        </div>
        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2">
            <div className="flex items-center gap-2">
              <QrCode className="h-3.5 w-3.5 text-emerald-300" />
              <span className="text-[11px] text-zinc-200">
                QR Stock Reconciliation
              </span>
            </div>
            <span className="font-mono text-[10px] text-emerald-300">
              SYNCED
            </span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2">
            <span className="text-[11px] text-zinc-300">
              Idempotent Payment TX
            </span>
            <span className="font-mono text-[10px] text-gold-300">
              0 DUPLICATES
            </span>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between text-[10px] text-zinc-500">
          <span>DynamoDB Transactions</span>
          <span>Cognito RBAC</span>
        </div>
      </div>
    );
  }

  if (study.previewType === "oncall") {
    return (
      <div className="w-full rounded-xl border border-white/10 bg-[#0C0A10] p-4 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/[0.07] pb-2.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
            <Terminal className="h-3 w-3 text-purple-300" />
            AI Incident Triage
          </span>
          <span className="rounded bg-purple-400/15 px-1.5 py-0.5 font-mono text-[9px] text-purple-200">
            -40% MTTR
          </span>
        </div>
        <div className="mt-3 rounded-lg border border-white/[0.06] bg-black/50 p-2.5 font-mono text-[10px] leading-relaxed text-zinc-300">
          <div className="text-zinc-500">$ correlate logs + traces + metrics</div>
          <div className="mt-1 text-gold-300">
            Root Cause: Lambda OOM on 3MB payload
          </div>
          <div className="text-emerald-300">
            Fix: S3 claim-check + 1GB memory tune
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between text-[10px] text-zinc-500">
          <span>Claude API · Prompt Fusion</span>
          <span>Human Feedback Loop</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full rounded-xl border border-white/10 bg-[#0A0E14] p-4 shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/[0.07] pb-2.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
          <ShieldCheck className="h-3.5 w-3.5 text-sky-300" />
          Enterprise Access Control
        </span>
        <span className="rounded bg-sky-400/15 px-1.5 py-0.5 font-mono text-[9px] text-sky-200">
          OKTA SSO
        </span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
          <div className="font-mono text-[9px] text-zinc-500">AUTH</div>
          <div className="mt-0.5 text-[11px] font-medium text-zinc-100">
            OIDC + RBAC
          </div>
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
          <div className="font-mono text-[9px] text-zinc-500">STORAGE</div>
          <div className="mt-0.5 text-[11px] font-medium text-zinc-100">
            PostgreSQL
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between text-[10px] text-zinc-500">
        <span>Spring Boot · JPA</span>
        <span>Docker CI/CD</span>
      </div>
    </div>
  );
}

function FlagshipShowcaseCard({
  study,
  badgeText,
  onOpenModal,
}: {
  study: CaseStudy;
  badgeText: string;
  onOpenModal: (study: CaseStudy) => void;
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const gallery = study.gallery || [];
  const activeSlide = gallery[slideIdx] || gallery[0];

  const prevSlide = () => {
    setSlideIdx((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setSlideIdx((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  };

  const thumbGridClass =
    gallery.length <= 2
      ? "grid-cols-2"
      : gallery.length === 3
      ? "grid-cols-3"
      : "grid-cols-2 sm:grid-cols-4";

  return (
    <div
      className={`work-card overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br ${study.accentGradient} p-5 sm:p-8 lg:p-10`}
    >
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left 7 cols: Interactive Image Stage + Filmstrip */}
        <div className="lg:col-span-7">
          <div className="mx-auto max-w-[960px]">
            {/* View Switcher Tabs */}
            {gallery.length > 1 && (
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {gallery.map((img, idx) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-all ${
                        slideIdx === idx
                          ? "border border-gold-400/60 bg-gold-400/15 text-gold-200"
                          : "border border-white/[0.08] bg-obsidian-950/70 text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                      }`}
                    >
                      0{idx + 1} · {img.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous screenshot"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.09] bg-obsidian-950/80 text-zinc-400 transition-colors hover:border-gold-400/50 hover:text-gold-200"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next screenshot"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.09] bg-obsidian-950/80 text-zinc-400 transition-colors hover:border-gold-400/50 hover:text-gold-200"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Active Large Visual */}
            {activeSlide && (
              <div>
                <div
                  onClick={() => onOpenModal(study)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onOpenModal(study);
                    }
                  }}
                  className="group relative aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-2xl border border-white/[0.12] bg-[#060608] shadow-2xl transition-colors hover:border-gold-400/50"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    key={activeSlide.src}
                    src={activeSlide.src}
                    alt={`${study.title} — ${activeSlide.label}`}
                    className="animate-fade-in h-full w-full object-contain contrast-[1.03] saturate-[1.05]"
                  />
                </div>
                <p className="mt-3.5 text-[13px] leading-[1.65] text-zinc-400 sm:text-sm">
                  <span className="font-semibold text-gold-300">
                    {activeSlide.label}:
                  </span>{" "}
                  {activeSlide.caption}
                </p>
              </div>
            )}

            {/* Thumbnail Filmstrip */}
            {gallery.length > 1 && (
              <div className={`mt-3.5 grid gap-3 ${thumbGridClass}`}>
                {gallery.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    className={`group relative aspect-[16/9] overflow-hidden rounded-xl border bg-[#060608] transition-all ${
                      slideIdx === idx
                        ? "border-gold-400 ring-2 ring-gold-400/40"
                        : "border-white/[0.1] opacity-90 hover:border-gold-400/50 hover:opacity-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.src}
                      alt={img.label}
                      className="h-full w-full object-cover contrast-[1.03]"
                    />
                    <span className="absolute bottom-1.5 left-2 rounded bg-black/80 px-1.5 py-0.5 font-mono text-[9px] text-zinc-100 backdrop-blur-sm">
                      {img.label}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right 5 cols: Narrative + Metrics + CTAs */}
        <div className="lg:col-span-5">
          <span className="inline-flex items-center rounded-full border border-gold-400/35 bg-gold-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-gold-300">
            {badgeText}
          </span>
          <h3 className="mt-4 font-serif text-3xl leading-[1.06] text-zinc-50 sm:text-4xl lg:text-[2.65rem]">
            {study.title}
          </h3>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
            {study.category}
          </p>
          <p className="mt-4 text-sm leading-[1.7] text-zinc-300 sm:text-[15px]">
            {study.shortDescription}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {study.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-white/[0.07] bg-obsidian-950/75 p-3.5"
              >
                <div className="font-serif text-2xl text-gold-300">
                  {m.value}
                </div>
                <div className="mt-0.5 text-[11px] text-zinc-400">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenModal(study)}
              className="gold-pill-btn text-xs sm:text-sm"
            >
              <span>Full case study</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            {study.liveUrl && (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="outline-pill-btn text-xs sm:text-sm"
              >
                <span>beatsofwa.org</span>
                <ExternalLink className="h-3.5 w-3.5 text-gold-400" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WorkSection() {
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const featuredStudies = CASE_STUDIES.filter((s) => s.featured);
  const secondaryStudies = CASE_STUDIES.filter((s) => !s.featured);

  useGSAP(
    () => {
      gsap.from(".work-card", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      className="border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="editorial-eyebrow mb-4">PRODUCTION SYSTEMS</div>
            <h2 className="font-serif text-4xl leading-[1.03] text-zinc-50 sm:text-5xl lg:text-[3.5rem]">
              Selected <span className="italic text-gold-300">work.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-[1.7] text-zinc-400 sm:text-[15px]">
            Real platforms shipped for community organizations, hospitality
            operations, and enterprise engineering teams. Click any build for
            the architecture breakdown.
          </p>
        </div>

        {/* Featured Full-Width Flagship Showcases (Beats of Washington + Sam's Tavern + Verdelle) */}
        <div className="mt-12 space-y-8">
          {featuredStudies.map((study, idx) => (
            <FlagshipShowcaseCard
              key={study.id}
              study={study}
              badgeText={
                idx === 0
                  ? "FLAGSHIP CASE STUDY"
                  : idx === 1
                  ? "FEATURED HOSPITALITY BUILD"
                  : "FEATURED E-COMMERCE BUILD"
              }
              onOpenModal={setActiveStudy}
            />
          ))}
        </div>

        {/* Secondary Production Builds */}
        {secondaryStudies.length > 0 && (
          <div className="mt-9 grid gap-7 md:grid-cols-2">
            {secondaryStudies.map((study) => (
              <button
                key={study.id}
                type="button"
                onClick={() => setActiveStudy(study)}
                className="work-card group text-left focus:outline-none"
              >
                <div
                  className={`relative flex items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br ${study.accentGradient} p-4 transition-all duration-300 group-hover:border-gold-400/45 group-hover:shadow-[0_12px_40px_rgba(0,0,0,0.45)] sm:p-5`}
                >
                  <div className="w-full">
                    <CaseStudyVisual study={study} />
                  </div>
                </div>

                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold-400/80">
                      {study.category}
                    </div>
                    <h3 className="mt-1 text-lg font-semibold text-zinc-100 transition-colors group-hover:text-gold-300">
                      {study.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                      {study.shortDescription}
                    </p>
                  </div>
                  <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/[0.08] text-gold-400 transition-all duration-200 group-hover:border-gold-400/50 group-hover:bg-gold-400/10">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <CaseStudyModal
        study={activeStudy}
        onClose={() => setActiveStudy(null)}
      />
    </section>
  );
}
