import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description: `Amazon Associates affiliate disclosure for ${siteConfig.name}.`,
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-6">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
          Compliance &amp; Transparency
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink tracking-tight">
          Affiliate Disclosure
        </h1>

        <div className="rounded-2xl border border-hairline bg-surface p-6">
          <p className="text-base font-medium text-ink">
            &ldquo;{siteConfig.affiliate.disclosureShort}&rdquo;
          </p>
        </div>

        <div className="space-y-4 text-sm sm:text-base text-ink-secondary leading-relaxed">
          <p>
            {siteConfig.name} participates in the Amazon Associates Program, an
            affiliate advertising programme designed to provide a means for sites
            to earn advertising fees by advertising and linking to Amazon.in
            (and international Amazon storefronts as we expand).
          </p>
          <p>
            When you click an outbound product link marked &ldquo;View on
            Amazon&rdquo; and make a qualifying purchase, we may earn a small
            commission at zero additional cost to you.
          </p>
          <p>
            Product prices, discounts, and availability are dynamic on Amazon
            and can change at any time. We only display INR pricing on{" "}
            {siteConfig.name} when it has been explicitly verified; otherwise, we
            direct you to Amazon.in to view the live price.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
