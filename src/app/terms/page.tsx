import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions for using ${siteConfig.name}.`,
};

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-6">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
          Legal
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink tracking-tight">
          Terms &amp; Conditions
        </h1>
        <p className="text-xs text-ink-muted">Last updated: December 2026</p>

        <div className="space-y-5 text-sm sm:text-base text-ink-secondary leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-ink">
              1. Discovery Platform Only
            </h2>
            <p>
              {siteConfig.name} curates product listings and buying guides for
              informational purposes. We do not sell products directly, process
              payments, or fulfill orders.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-ink">
              2. Accuracy &amp; Pricing
            </h2>
            <p>
              While we aim to keep product descriptions and guides helpful and
              accurate, product specifications, availability, and pricing are
              determined solely by Amazon.in and its sellers at the time of
              purchase.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-ink">
              3. Outbound &amp; Planned Affiliate Links
            </h2>
            <p>{siteConfig.affiliate.disclosureShort}</p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
