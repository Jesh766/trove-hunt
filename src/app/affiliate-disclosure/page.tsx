import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description: `Affiliate and outbound link disclosure for ${siteConfig.name}.`,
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
          <p className="text-base font-medium text-ink leading-relaxed">
            {siteConfig.affiliate.disclosureShort}
          </p>
        </div>

        <div className="space-y-4 text-sm sm:text-base text-ink-secondary leading-relaxed">
          <p>
            {siteConfig.name} is a product discovery and buying-guide website
            for shoppers in India. Participation in the Amazon Associates India
            affiliate program is planned for the future, and this disclosure
            will be updated accordingly once affiliate links are active.
          </p>
          <p>
            At present, outbound links labelled &ldquo;View on Amazon.in&rdquo;
            are standard, non-affiliate links that take you directly to the
            corresponding product page on Amazon.in.
          </p>
          <p>
            Product prices, discounts, and stock availability on Amazon.in can
            change at any time. {siteConfig.name} does not invent prices or
            ratings and encourages visitors to check live product details
            directly on Amazon.in before purchasing.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
