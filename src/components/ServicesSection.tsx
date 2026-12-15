"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { SERVICES } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export default function ServicesSection({
  onSelectService,
}: ServicesSectionProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".service-row", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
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

  const handleEnquire = (serviceTitle: string) => {
    onSelectService(serviceTitle);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Sticky Editorial Header */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="editorial-eyebrow mb-4">SERVICES</div>
              <h2 className="font-serif text-4xl leading-[1.03] text-zinc-50 sm:text-5xl lg:text-[3.5rem]">
                What we <span className="italic text-gold-300">build.</span>
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-[1.7] text-zinc-400 sm:text-[15px]">
                Choose a capability to see how a custom build is structured from
                architecture through production launch.
              </p>
            </div>
          </div>

          {/* Right Numbered Accordion */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
              {SERVICES.map((service, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={service.number} className="service-row">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="group flex w-full items-center justify-between gap-4 py-6 text-left transition-colors"
                    >
                      <div className="flex items-baseline gap-5 sm:gap-7">
                        <span className="font-mono text-xs text-gold-400/90">
                          {service.number}
                        </span>
                        <span
                          className={`text-lg font-medium tracking-tight transition-colors sm:text-2xl ${
                            isOpen
                              ? "text-gold-300"
                              : "text-zinc-100 group-hover:text-gold-200"
                          }`}
                        >
                          {service.title}
                        </span>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/[0.08] text-zinc-400 transition-colors group-hover:border-gold-400/40 group-hover:text-gold-300">
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100 pb-7"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden pl-9 sm:pl-12">
                        <p className="max-w-2xl text-sm leading-[1.75] text-zinc-300/90 sm:text-[15px]">
                          {service.summary}
                        </p>
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="rounded-full border border-white/[0.08] bg-obsidian-850 px-3.5 py-1.5 text-xs text-zinc-300"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                        <button
                          type="button"
                          onClick={() => handleEnquire(service.title)}
                          className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-gold-400 transition-colors hover:text-gold-200"
                        >
                          <span>Enquire about this service</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
