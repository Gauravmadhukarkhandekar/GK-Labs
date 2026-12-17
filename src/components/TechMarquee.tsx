"use client";

const STACK_ITEMS = [
  "AWS Serverless",
  "Amazon Bedrock",
  "AWS Rekognition",
  "Next.js & React",
  "Node.js & TypeScript",
  "DynamoDB Transactions",
  "PostgreSQL",
  "Okta SSO / OIDC",
  "Stripe & Square",
  "Spring Boot",
  "Docker CI/CD",
  "Three.js & GSAP",
];

function MarqueeTrack() {
  return (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {STACK_ITEMS.map((item) => (
        <div key={item} className="flex items-center gap-8">
          <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400 transition-colors duration-300 hover:text-gold-300">
            {item}
          </span>
          <svg
            viewBox="0 0 12 12"
            className="h-2 w-2 shrink-0 text-gold-400/55"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M6 0L12 6L6 12L0 6L6 0Z" />
          </svg>
        </div>
      ))}
    </div>
  );
}

export default function TechMarquee() {
  return (
    <div
      className="relative overflow-hidden border-b border-white/[0.06] bg-obsidian-950/90 py-5"
      aria-label="Core production technologies"
    >
      {/* Edge fade masks */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-obsidian-950 to-transparent sm:w-32"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-obsidian-950 to-transparent sm:w-32"
        aria-hidden="true"
      />

      <div className="group flex w-max">
        <div className="animate-marquee flex group-hover:[animation-play-state:paused]">
          <MarqueeTrack />
          <MarqueeTrack />
        </div>
      </div>
    </div>
  );
}
