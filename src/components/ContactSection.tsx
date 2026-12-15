"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  Check,
  Copy,
  Mail,
  MessageSquare,
  Phone,
  QrCode,
  Send,
  UserPlus,
} from "lucide-react";
import { SERVICES, SITE } from "@/data/site";
import { downloadVCard } from "@/lib/vcard";

interface ContactSectionProps {
  selectedService: string;
  enquiryMode: "Project Inquiry" | "Agency Partner";
  onChangeMode: (mode: "Project Inquiry" | "Agency Partner") => void;
  onOpenQr: () => void;
}

export default function ContactSection({
  selectedService,
  enquiryMode,
  onChangeMode,
  onOpenQr,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(
    selectedService || SERVICES[0].title
  );
  const [timeline, setTimeline] = useState("1–2 months");
  const [message, setMessage] = useState("");

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedEnquiry, setCopiedEnquiry] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  const buildSummaryText = () => {
    return [
      `GKLABS. ${enquiryMode}`,
      `Name: ${name || "(Not provided)"}`,
      `Email: ${email || "(Not provided)"}`,
      `Service: ${service}`,
      `Target Timeline: ${timeline}`,
      "",
      "Project Brief:",
      message || "(No details provided yet)",
    ].join("\n");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleCopyEnquiry = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopiedEnquiry(true);
      setTimeout(() => setCopiedEnquiry(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleOpenEmailDraft = () => {
    const subject = encodeURIComponent(
      `[GKLABS.] ${enquiryMode} — ${service}`
    );
    const body = encodeURIComponent(buildSummaryText());
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  };

  const handleContinueWhatsApp = () => {
    if (!SITE.whatsappNumber) return;
    const text = encodeURIComponent(buildSummaryText());
    window.open(
      `https://wa.me/${SITE.whatsappNumber}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // If Web3Forms key isn't configured yet, seamlessly open the prefilled email draft
    if (!SITE.web3FormsAccessKey) {
      handleOpenEmailDraft();
      setStatus("success");
      setFeedback(
        "Opened your prefilled email draft. Add your free Web3Forms key in src/data/site.ts for instant 1-click inbox delivery."
      );
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: SITE.web3FormsAccessKey,
          subject: `[GKLABS.] ${enquiryMode} — ${service}`,
          from_name: name || "GKLABS Website Lead",
          name,
          email,
          enquiry_type: enquiryMode,
          service,
          timeline,
          message,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setStatus("success");
        setFeedback(
          "Enquiry sent! Gaurav will review your brief and reply within 24 hours."
        );
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
        setFeedback(
          data.message ||
            "Something went wrong. Please use Open Email Draft or email directly."
        );
      }
    } catch {
      setStatus("error");
      setFeedback(
        "Network issue sending form. Please use Open Email Draft or email directly."
      );
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Direct Channels */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-400">
              CONTACT &amp; ENQUIRIES
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.03] text-zinc-50 sm:text-5xl lg:text-[3.6rem]">
              What would you
              <br />
              like to <span className="italic text-gold-300">build?</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-[1.7] text-zinc-400 sm:text-[15px]">
              Send your project brief directly through the form, open a
              prefilled email draft, or save my digital business card to reach
              out whenever your team is ready.
            </p>

            {/* Direct Contact Rows */}
            <div className="mt-8 space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-obsidian-900/90 px-4 py-3.5">
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex min-w-0 items-center gap-3 text-sm text-zinc-200 hover:text-gold-300"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold-400" />
                  <span className="truncate">{SITE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/[0.08] bg-obsidian-850 px-2.5 py-1 text-[11px] text-zinc-300 transition-colors hover:border-gold-400/40 hover:text-gold-200"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {SITE.phoneDisplay && (
                <a
                  href={`tel:${SITE.phoneRaw}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-obsidian-900/90 px-4 py-3.5 text-sm text-zinc-200 transition-colors hover:border-gold-400/35 hover:text-gold-300"
                >
                  <span className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-gold-400" />
                    <span>{SITE.phoneDisplay}</span>
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    SEATTLE, WA
                  </span>
                </a>
              )}

              {SITE.whatsappNumber && (
                <a
                  href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
                    "Hi Gaurav, I would like to discuss a project with GKLABS."
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-obsidian-900/90 px-4 py-3.5 text-sm text-zinc-200 transition-colors hover:border-gold-400/35 hover:text-gold-300"
                >
                  <span className="flex items-center gap-3">
                    <MessageSquare className="h-4 w-4 text-gold-400" />
                    <span>WhatsApp ({SITE.phoneDisplay})</span>
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    DIRECT CHAT
                  </span>
                </a>
              )}
            </div>

            {/* vCard + QR Actions */}
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={downloadVCard}
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.09] bg-obsidian-900 px-4 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-gold-400/45 hover:text-gold-200"
              >
                <UserPlus className="h-3.5 w-3.5 text-gold-400" />
                <span>Save Contact (.vcf)</span>
              </button>
              <button
                type="button"
                onClick={onOpenQr}
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.09] bg-obsidian-900 px-4 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-gold-400/45 hover:text-gold-200"
              >
                <QrCode className="h-3.5 w-3.5 text-gold-400" />
                <span>Show QR Card</span>
              </button>
            </div>
          </div>

          {/* Right Smart Web3Forms Enquiry Builder */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-white/[0.08] bg-obsidian-900/90 p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] pb-5">
                <div>
                  <h3 className="text-lg font-semibold text-zinc-100">
                    Start an enquiry
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400">
                    Tell me what you&apos;re building. Direct reply within 24
                    hours.
                  </p>
                </div>

                {/* Mode Switcher */}
                <div className="inline-flex rounded-lg border border-white/[0.08] bg-obsidian-950 p-1">
                  {(["Project Inquiry", "Agency Partner"] as const).map(
                    (mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => onChangeMode(mode)}
                        className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                          enquiryMode === mode
                            ? "bg-gold-400/15 text-gold-300"
                            : "text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        {mode}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Name
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-xl border border-white/[0.09] bg-obsidian-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 focus:border-gold-400/60 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Business email
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border border-white/[0.09] bg-obsidian-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 focus:border-gold-400/60 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-service"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Service required
                  </label>
                  <select
                    id="enquiry-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/[0.09] bg-obsidian-950 px-3.5 py-2.5 text-sm text-zinc-100 focus:border-gold-400/60 focus:outline-none"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.number} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-timeline"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Target timeline
                  </label>
                  <select
                    id="enquiry-timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/[0.09] bg-obsidian-950 px-3.5 py-2.5 text-sm text-zinc-100 focus:border-gold-400/60 focus:outline-none"
                  >
                    <option value="ASAP (2–4 weeks)">ASAP (2–4 weeks)</option>
                    <option value="1–2 months">1–2 months</option>
                    <option value="3+ months / Roadmap">
                      3+ months / Roadmap
                    </option>
                    <option value="Exploring / Prototype">
                      Exploring / Prototype
                    </option>
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="enquiry-brief"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Brief project description
                </label>
                <textarea
                  id="enquiry-brief"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="What are you looking to build, automate, or fix?"
                  className="mt-1.5 w-full resize-none rounded-xl border border-white/[0.09] bg-obsidian-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 focus:border-gold-400/60 focus:outline-none"
                />
              </div>

              {feedback && (
                <div
                  className={`mt-4 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
                    status === "error"
                      ? "border-red-500/30 bg-red-500/10 text-red-200"
                      : "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
                  }`}
                >
                  {feedback}
                </div>
              )}

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="gold-pill-btn disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {status === "submitting"
                      ? "Sending..."
                      : SITE.web3FormsAccessKey
                      ? "Send enquiry"
                      : "Open email draft"}
                  </span>
                </button>

                {SITE.whatsappNumber && (
                  <button
                    type="button"
                    onClick={handleContinueWhatsApp}
                    className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-5 py-3 text-xs font-medium text-gold-200 transition-all duration-200 hover:border-gold-400 hover:bg-gold-400/20 sm:text-sm"
                  >
                    <MessageSquare className="h-4 w-4 text-gold-300" />
                    <span>Continue in WhatsApp</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleCopyEnquiry}
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-obsidian-850 px-4 py-3 text-xs font-medium text-zinc-300 transition-colors hover:border-gold-400/45 hover:text-gold-200"
                >
                  {copiedEnquiry ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy enquiry</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
