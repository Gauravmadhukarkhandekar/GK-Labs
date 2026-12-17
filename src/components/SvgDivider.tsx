"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function SvgDivider() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = wrapRef.current;
      if (!el) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          end: "top 58%",
          scrub: 0.7,
        },
      });

      tl.fromTo(
        ".divider-line-left",
        { scaleX: 0 },
        { scaleX: 1, ease: "power2.out" },
        0
      )
        .fromTo(
          ".divider-line-right",
          { scaleX: 0 },
          { scaleX: 1, ease: "power2.out" },
          0
        )
        .fromTo(
          ".divider-diamond",
          { scale: 0, rotate: -45, opacity: 0 },
          { scale: 1, rotate: 0, opacity: 1, ease: "back.out(1.7)" },
          0
        );
    },
    { scope: wrapRef }
  );

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none mx-auto flex w-full items-center justify-center px-6 sm:px-10 lg:px-16 xl:px-20"
      aria-hidden="true"
    >
      <div className="divider-line-left h-px flex-1 origin-right bg-gradient-to-l from-gold-400/50 via-white/[0.08] to-transparent" />
      <svg
        viewBox="0 0 24 24"
        className="divider-diamond mx-3 h-3.5 w-3.5 shrink-0"
        fill="none"
      >
        <path
          d="M12 2L22 12L12 22L2 12L12 2Z"
          stroke="#D6B272"
          strokeWidth="1.2"
          strokeOpacity="0.7"
          fill="#070708"
        />
        <circle cx="12" cy="12" r="2" fill="#E4C88B" />
      </svg>
      <div className="divider-line-right h-px flex-1 origin-left bg-gradient-to-r from-gold-400/50 via-white/[0.08] to-transparent" />
    </div>
  );
}
