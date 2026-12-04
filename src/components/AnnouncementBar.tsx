"use client";

import { useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { siteConfig } from "@/config/site";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-dark text-canvas text-xs tracking-wide border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-4">
        <div className="w-4 hidden sm:block" aria-hidden="true" />
        <p className="text-center font-normal text-canvas/90 leading-snug">
          <span>{siteConfig.affiliate.disclosureBanner}</span>{" "}
          <Link
            href="/affiliate-disclosure"
            className="underline underline-offset-4 text-canvas hover:text-white transition-colors ml-1"
          >
            Learn more
          </Link>
        </p>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss announcement"
          className="text-canvas/60 hover:text-canvas transition-colors p-0.5 shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
