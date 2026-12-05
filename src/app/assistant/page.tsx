import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { TroveAssistantClient } from "@/components/TroveAssistantClient";
import { siteConfig } from "@/config/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Trove AI & Trove Match — Shopping Assistant",
  description: `Ask ${siteConfig.name} AI to help you find gadgets, desk setup gear, gifts, and everyday essentials from our curated India catalogue.`,
  alternates: { canonical: `${siteConfig.url}/assistant` },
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
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              Trove Match · Not just recommendations. The right match for what you need.
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl text-ink tracking-tight">
              Let&apos;s find something worth buying.
            </h1>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Tell me what you&apos;re looking for. I&apos;ll help you discover
              products that fit your needs and budget—grounded strictly in the{" "}
              {siteConfig.name} catalogue.
            </p>
          </div>

          <Link
            href="/decision-guide"
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline-strong bg-surface px-4 py-2 text-xs font-semibold text-ink hover:border-ink transition-colors shrink-0 self-start md:self-auto"
          >
            <span>Prefer guided steps? Decision Guide</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <TroveAssistantClient initialQuery={params.q || ""} />
      </main>

      <Footer />
    </div>
  );
}
