import { SITE } from "@/data/site";
import { GkMonogram } from "./Navbar";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="mx-auto flex w-full flex-col items-center justify-between gap-4 px-6 text-center sm:flex-row sm:px-10 sm:text-left lg:px-16 xl:px-20">
        <div className="flex items-center gap-3">
          <GkMonogram className="h-6 w-6" />
          <span className="font-sans text-xs font-semibold tracking-[0.22em] text-zinc-200">
            {SITE.brand}
          </span>
        </div>

        <p className="text-xs text-zinc-500">
          Designed &amp; engineered by {SITE.founder} · {SITE.location}
        </p>

        <div className="flex items-center gap-5 text-xs text-zinc-500">
          <a href="#services" className="hover:text-gold-300">
            Services
          </a>
          <a href="#work" className="hover:text-gold-300">
            Work
          </a>
          <a href="#contact" className="hover:text-gold-300">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
