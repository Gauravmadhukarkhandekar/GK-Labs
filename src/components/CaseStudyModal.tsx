"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, ExternalLink, X } from "lucide-react";
import { CaseStudy } from "@/data/site";

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
}

export default function CaseStudyModal({
  study,
  onClose,
}: CaseStudyModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [study?.id]);

  useEffect(() => {
    if (!study) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [study, onClose]);

  if (!study) return null;

  const gallery = study.gallery || [];
  const activeImage = gallery[activeImageIdx];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/[0.1] bg-obsidian-900 p-6 shadow-2xl sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold-400">
              {study.category}
            </p>
            <h3
              id="case-study-title"
              className="mt-2 font-serif text-3xl text-zinc-50 sm:text-4xl"
            >
              {study.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.1] text-zinc-400 transition-colors hover:border-gold-400/50 hover:text-zinc-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Interactive Gallery (when screenshots exist) */}
        {activeImage && (
          <div className="mt-6">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/[0.12] bg-[#060608]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeImage.src}
                alt={`${study.title} — ${activeImage.label}`}
                className="h-full w-full object-contain contrast-[1.03] saturate-[1.05]"
              />
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
              <span className="font-semibold text-gold-300">
                {activeImage.label}:
              </span>{" "}
              {activeImage.caption}
            </p>

            {gallery.length > 1 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {gallery.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
                      activeImageIdx === idx
                        ? "border border-gold-400/60 bg-gold-400/15 text-gold-200"
                        : "border border-white/[0.08] bg-obsidian-850 text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    0{idx + 1} · {img.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Metrics strip */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {study.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-white/[0.07] bg-obsidian-850 p-3.5"
            >
              <div className="font-serif text-2xl text-gold-300">{m.value}</div>
              <div className="mt-0.5 text-[11px] text-zinc-400">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Challenge & Solution */}
        <div className="mt-7 grid gap-6 sm:grid-cols-2">
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
              The Challenge
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              {study.challenge}
            </p>
          </div>
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
              The Architecture
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              {study.solution}
            </p>
          </div>
        </div>

        {/* Engineering Highlights */}
        <div className="mt-7">
          <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
            Key Engineering Highlights
          </h4>
          <ul className="mt-3 space-y-2.5">
            {study.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Stack */}
        <div className="mt-7">
          <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
            Stack
          </h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {study.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/[0.08] bg-obsidian-850 px-3 py-1 font-mono text-[11px] text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
          {study.liveUrl ? (
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-gold-300 transition-colors hover:text-gold-200"
            >
              <span>Visit live platform</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          ) : (
            <span className="font-mono text-xs text-zinc-500">
              Private production deployment (client NDA)
            </span>
          )}

          <a
            href="#contact"
            onClick={onClose}
            className="gold-pill-btn text-xs sm:text-sm"
          >
            <span>Build something similar</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
