import type { Metadata } from "next";
import Link from "next/link";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn how ${siteConfig.name} curates trending, viral, and everyday products for India.`,
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-8">
        <div className="space-y-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            About {siteConfig.name}
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-ink tracking-tight">
            Curating the internet&apos;s most useful finds for India.
          </h1>
        </div>

        <div className="space-y-5 text-base text-ink-secondary leading-relaxed">
          <p>
            {siteConfig.name} is an independent product discovery catalogue built
            for people who love finding clever, well-designed everyday objects
            without spending hours sifting through repetitive marketplace
            listings.
          </p>
          <p>
            We focus on eight core categories — from desk setups and compact
            gadgets to kitchen rituals and budget-friendly upgrades — highlighting
            what makes each product stand out alongside honest trade-offs to
            keep in mind.
          </p>
          <p>
            We do not process payments, hold inventory, or handle shipping. When
            something catches your eye, clicking{" "}
            <strong className="text-ink">View on Amazon</strong> takes you
            directly to Amazon.in to check live pricing, availability, and
            verified buyer reviews.
          </p>
        </div>

        <div className="rounded-2xl border border-hairline bg-surface p-6 space-y-2">
          <h2 className="text-sm font-semibold text-ink">
            Affiliate Transparency
          </h2>
          <p className="text-sm text-ink-secondary">
            {siteConfig.affiliate.disclosureShort} This never influences what we
            feature or how we describe pros and cons.
          </p>
          <Link
            href="/affiliate-disclosure"
            className="inline-block text-xs font-semibold text-accent hover:underline pt-1"
          >
            Read full Affiliate Disclosure →
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
