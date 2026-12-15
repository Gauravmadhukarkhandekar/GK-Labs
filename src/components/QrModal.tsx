"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { UserPlus, X } from "lucide-react";
import { SITE } from "@/data/site";
import { downloadVCard, generateVCard } from "@/lib/vcard";

interface QrModalProps {
  open: boolean;
  onClose: () => void;
}

export default function QrModal({ open, onClose }: QrModalProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");

  useEffect(() => {
    if (!open) return;
    let active = true;
    QRCode.toDataURL(generateVCard(), {
      width: 240,
      margin: 2,
      color: {
        dark: "#070708",
        light: "#F5F0E6",
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {});

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      active = false;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Digital Business Card QR"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-2xl border border-white/[0.1] bg-obsidian-900 p-7 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-400">
            DIGITAL BUSINESS CARD
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close QR modal"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.09] text-zinc-400 hover:text-zinc-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 flex justify-center">
          <div className="rounded-2xl border border-gold-400/30 bg-[#F5F0E6] p-3">
            {qrDataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={qrDataUrl}
                alt={`QR code for ${SITE.founder}`}
                className="h-48 w-48 rounded-lg"
              />
            ) : (
              <div className="h-48 w-48 animate-pulse rounded-lg bg-zinc-200" />
            )}
          </div>
        </div>

        <h3 className="mt-5 text-base font-semibold text-zinc-100">
          {SITE.founder}
        </h3>
        <p className="mt-0.5 text-xs text-zinc-400">
          {SITE.brand} · {SITE.location}
        </p>
        <p className="mt-2 text-xs text-zinc-500">
          Scan with your phone camera to save contact details instantly.
        </p>

        <button
          type="button"
          onClick={downloadVCard}
          className="gold-pill-btn mt-5 w-full text-xs"
        >
          <UserPlus className="h-4 w-4" />
          <span>Download Contact (.vcf)</span>
        </button>
      </div>
    </div>
  );
}
