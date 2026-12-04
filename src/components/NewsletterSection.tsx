"use client";

import { useState, FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "subscribed">("idle");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      return;
    }
    setStatus("subscribed");
    setEmail("");
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20"
    >
      <div className="rounded-3xl bg-subtle border border-hairline px-6 py-12 sm:px-12 lg:px-16 lg:py-16">
        <div className="max-w-2xl mx-auto text-center space-y-5">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            Weekly Dispatch
          </span>
          <h2
            id="newsletter-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ink tracking-tight"
          >
            The Sunday Edit, straight to your inbox.
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary max-w-lg mx-auto leading-relaxed">
            Five genuinely useful finds every week — clever gadgets, desk upgrades,
            and high-value discoveries worth knowing about. Zero spam.
          </p>

          {status === "subscribed" ? (
            <div className="inline-flex items-center gap-2 rounded-full bg-surface border border-sage/30 px-5 py-3 text-sm font-medium text-sage">
              <CheckCircle2 className="w-4 h-4" />
              <span>
                You&apos;re on the preview list! (Connect an email provider to send live digests.)
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-md mx-auto"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                placeholder="you@example.com"
                className="flex-1 rounded-full border border-hairline-strong bg-surface px-5 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-dark px-6 py-3 text-sm font-medium text-canvas hover:bg-accent transition-colors shrink-0"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {status === "error" && (
            <p className="text-xs text-accent font-medium">
              Please enter a valid email address.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
