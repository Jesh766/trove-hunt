import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { TroveAssistantClient } from "@/components/TroveAssistantClient";
import { siteConfig } from "@/config/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Trove AI — Shopping Assistant",
  description: `Ask ${siteConfig.name} AI to help you find gadgets, desk setup gear, gifts, and everyday essentials from our curated India catalogue.`,
};

interface AssistantPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function AssistantPage({
  searchParams,
}: AssistantPageProps) {
  const params = await searchParams;

  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8">
        <div className="max-w-2xl space-y-3">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            Smart Product Discovery
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-ink tracking-tight">
            Not sure what to buy? Just ask.
          </h1>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            Tell Trove AI what you&apos;re looking for, your budget, and what
            matters to you. Recommendations are grounded strictly in the{" "}
            {siteConfig.name} catalogue.
          </p>
        </div>

        <TroveAssistantClient initialQuery={params.q || ""} />
      </main>

      <Footer />
    </div>
  );
}
