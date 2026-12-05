import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { DecisionGuideClient } from "@/components/DecisionGuideClient";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Shopping Decision Guide",
  description: `Answer up to 3 quick questions—or skip anytime—to match with suitable products in the ${siteConfig.name} catalogue.`,
  alternates: { canonical: `${siteConfig.url}/decision-guide` },
};

export default function DecisionGuidePage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
        <div className="max-w-2xl space-y-3">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            Trove Match · Decision Guide
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-ink tracking-tight">
            Narrow down what actually fits.
          </h1>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            Pick a quick 3-step finder below—skip any question you want—and
            we&apos;ll send your preferences straight to Trove AI.
          </p>
        </div>

        <DecisionGuideClient />
      </main>

      <Footer />
    </div>
  );
}
