"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Check } from "lucide-react";
import { PARTNER_BENEFITS } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

interface PartnerSectionProps {
  onSelectAgencyMode: () => void;
}

export default function PartnerSection({
  onSelectAgencyMode,
}: PartnerSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".partner-card", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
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

  const handlePartnerClick = () => {
    onSelectAgencyMode();
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="partners"
      ref={sectionRef}
      className="border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="partner-card rounded-3xl border border-white/[0.08] bg-obsidian-900/90 p-7 sm:p-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-400">
                FOUNDERS &amp; AGENCY PARTNERS
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-[1.04] text-zinc-50 sm:text-5xl lg:text-[3.35rem]">
                Your technical partner{" "}
                <span className="italic text-gold-300">behind the scenes.</span>
              </h2>
              <p className="mt-4 text-sm leading-[1.7] text-zinc-300/90 sm:text-[15px]">
                Whether you&apos;re a business owner shipping a flagship product
                or a design/marketing agency needing a reliable senior engineer,
                GKLABS. delivers production code with zero drama.
              </p>
              <button
                type="button"
                onClick={handlePartnerClick}
                className="gold-pill-btn mt-7"
              >
                <span>Discuss a partnership</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Right 2x3 Checkmark Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {PARTNER_BENEFITS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/[0.06] bg-obsidian-950/75 p-5 transition-colors hover:border-gold-400/25"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-gold-400/35 bg-gold-400/10 text-gold-300">
                      <Check className="h-3 w-3" />
                    </span>
                    <div>
                      <h3 className="text-[15px] font-semibold text-zinc-100">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-[1.65] text-zinc-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
