"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PROCESS_STEPS } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".process-step", {
        y: 24,
        opacity: 0,
        duration: 0.7,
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
      id="process"
      ref={sectionRef}
      className="border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-400">
          DELIVERY PROCESS
        </p>
        <h2 className="mt-3 font-serif text-4xl leading-[1.04] text-zinc-50 sm:text-5xl lg:text-[3.5rem]">
          From first sketch to <span className="italic text-gold-300">launch.</span>
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-[1.7] text-zinc-400 sm:text-[15px]">
          We align on clear outcomes, validate a working prototype early, and
          ship tested software with zero black-box surprises.
        </p>

        <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="process-step rounded-2xl border border-white/[0.07] bg-obsidian-900/75 p-6 transition-colors hover:border-gold-400/30"
            >
              <span className="inline-flex h-8 w-9 items-center justify-center rounded-md border border-gold-400/30 bg-gold-400/10 font-mono text-xs text-gold-300">
                {step.number}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-zinc-100">
                {step.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.65] text-zinc-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
