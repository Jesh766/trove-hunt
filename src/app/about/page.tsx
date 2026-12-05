import type { Metadata } from "next";
import Link from "next/link";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${siteConfig.name}, our curated product discovery catalogue, and buying guides for shoppers in India.`,
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-10">
        <div className="space-y-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            About {siteConfig.name}
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-ink tracking-tight">
            Practical product discovery and buying guides for India.
          </h1>
        </div>

        <div className="space-y-6 text-base text-ink-secondary leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-ink">What We Do</h2>
            <p>
              {siteConfig.name} is an independent product discovery website and
              editorial guide library focused on everyday gear available to
              shoppers in India. Our goal is to make it easier to browse useful
              gadgets, workspace accessories, kitchen tools, and personal care
              items without sifting through cluttered marketplace pages.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-ink">
              How Our Catalogue Is Organized
            </h2>
            <p>
              Products on {siteConfig.name} are grouped into eight focused
              categories—including Desk Setup &amp; Productivity, Smart Home &amp;
              Gadgets, Tech &amp; Charging Accessories, Home &amp; Kitchen,
              Lifestyle &amp; Everyday Essentials, Personal Care &amp; Grooming,
              Everyday Value Finds, and Spotlight Collection. Alongside product
              listings, our{" "}
              <Link
                href="/guides"
                className="text-ink underline underline-offset-4 hover:text-accent"
              >
                Buying Guides
              </Link>{" "}
              explain key features and practical trade-offs to consider before
              purchasing.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-ink">
              No Direct Sales or Checkout
            </h2>
            <p>
              {siteConfig.name} does not sell products directly, hold inventory,
              process payments, or handle shipping. Clicking{" "}
              <strong className="text-ink">View on Amazon.in</strong> takes you
              directly to the product listing on Amazon.in so you can check
              current pricing, seller details, delivery estimates, and customer
              reviews firsthand.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-ink">
              Editorial Standards &amp; Accuracy
            </h2>
            <p>
              We do not invent prices, discounts, ratings, or review counts.
              When live pricing or availability is not displayed on{" "}
              {siteConfig.name}, visitors are directed to Amazon.in for the
              latest information.
            </p>
          </section>
        </div>

        <div className="rounded-2xl border border-hairline bg-surface p-6 space-y-2">
          <h2 className="text-sm font-semibold text-ink">
            Planned Affiliate Program Participation
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            {siteConfig.affiliate.disclosureShort}
          </p>
          <div className="pt-1 flex flex-wrap gap-4 text-xs font-semibold">
            <Link
              href="/affiliate-disclosure"
              className="text-accent hover:underline"
            >
              Read Affiliate Disclosure →
            </Link>
            <Link
              href="/contact"
              className="text-ink hover:text-accent transition-colors"
            >
              Contact Us →
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
