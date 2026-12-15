"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/site";

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section
      id="faq"
      className="border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-400">
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 className="mt-3 font-serif text-4xl leading-[1.04] text-zinc-50 sm:text-5xl lg:text-[3.5rem]">
            Straight answers{" "}
            <span className="italic text-gold-300">before we start.</span>
          </h2>
        </div>

        <div className="mt-11 overflow-hidden rounded-2xl border border-white/[0.08] bg-obsidian-900/75 divide-y divide-white/[0.07]">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-white/[0.02]"
                >
                  <span className="text-[15px] font-semibold text-zinc-100 sm:text-[17px]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-gold-400 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden px-6">
                    <p className="pb-5 text-sm leading-[1.75] text-zinc-400 sm:text-[15px]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
