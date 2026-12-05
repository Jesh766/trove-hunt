import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckSquare,
  Clock,
  User,
} from "lucide-react";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORY_MAP } from "@/data/categories";
import { siteConfig } from "@/config/site";
import { GUIDES, getGuideBySlug } from "@/data/guides";
import { getAllProducts } from "@/lib/products-store";

export const dynamic = "force-dynamic";

interface GuideDetailProps {
  params: Promise<{ slug: string }>;
}

function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(isoDate));
}

export async function generateMetadata({
  params,
}: GuideDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return { title: "Guide Not Found" };

  return {
    title: guide.title,
    description: guide.summary,
    alternates: { canonical: `${siteConfig.url}/guides/${guide.slug}` },
  };
}

export default async function GuideDetailPage({ params }: GuideDetailProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const allProducts = await getAllProducts();
  const relatedProducts = allProducts
    .filter((p) => p.category === guide.category)
    .slice(0, 4);
  const category = CATEGORY_MAP[guide.category];
  const otherGuides = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <Link
          href="/guides"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-ink transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to all guides
        </Link>

        <article className="space-y-10">
          <header className="space-y-4 border-b border-hairline pb-8">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-semibold uppercase tracking-[0.16em] text-accent">
                {guide.eyebrow}
              </span>
              <span className="text-ink-muted">·</span>
              <span className="inline-flex items-center gap-1 text-ink-muted">
                <Clock className="w-3.5 h-3.5" />
                {guide.readingTime}
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl text-ink tracking-tight leading-[1.08]">
              {guide.title}
            </h1>

            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
              {guide.summary}
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-1 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                By <strong className="text-ink font-medium">{guide.author}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                Published {formatDate(guide.publishedDate)} · Updated {formatDate(guide.updatedDate)}
              </span>
            </div>
          </header>

          {/* Guide Body */}
          <div className="space-y-8">
            {guide.sections.map((section) => (
              <section key={section.heading} className="space-y-2.5">
                <h2 className="font-serif text-2xl sm:text-3xl text-ink">
                  {section.heading}
                </h2>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          {/* Options Comparison */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl text-ink">
              Comparing Your Options
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {guide.comparisons.map((item) => (
                <div
                  key={item.option}
                  className="rounded-2xl border border-hairline bg-surface p-5 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-ink">
                      {item.option}
                    </h3>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-sage mb-1">
                        Best For
                      </p>
                      <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                        {item.bestFor}
                      </p>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-hairline">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-accent mb-1">
                      Drawback
                    </p>
                    <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {item.drawback}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Buying Checklist */}
          <section className="rounded-2xl border border-hairline bg-subtle/60 p-6 space-y-3">
            <h2 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink">
              <CheckSquare className="w-4 h-4 text-accent" />
              Before You Buy Checklist
            </h2>
            <ul className="space-y-2.5">
              {guide.checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-ink-secondary leading-relaxed"
                >
                  <span className="mt-1 h-2 w-2 rounded-full bg-accent shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Key Takeaways */}
          <div className="rounded-2xl border border-hairline bg-surface p-6 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-sage">
              Key Takeaways
            </h2>
            <ul className="space-y-2">
              {guide.takeaways.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-ink leading-relaxed"
                >
                  <Check className="w-4 h-4 text-sage shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Facts to Check & Sources */}
          <div className="rounded-2xl border border-hairline bg-subtle/40 p-6 space-y-4">
            <div className="space-y-2">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Specs to Verify on the Product Listing
              </h2>
              <ul className="space-y-1.5 text-xs sm:text-sm text-ink-secondary list-disc list-inside">
                {guide.factsToCheck.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            </div>
            {guide.sources.length > 0 && (
              <div className="pt-3 border-t border-hairline space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Reference Sources
                </h3>
                <ul className="flex flex-wrap gap-3 text-xs">
                  {guide.sources.map((src) => (
                    <li key={src.url}>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:underline underline-offset-4 font-medium"
                      >
                        {src.label} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </article>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-14 pt-10 border-t border-hairline">
            <div className="flex items-end justify-between mb-6">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                  Related Category
                </span>
                <h2 className="font-serif text-3xl text-ink mt-1">
                  {category?.name ?? "Explore Products"}
                </h2>
              </div>
              <Link
                href={`/category/${guide.category}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-accent"
              >
                View category
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedProducts.slice(0, 2).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        {/* More Guides */}
        <section className="mt-14 pt-10 border-t border-hairline">
          <h2 className="font-serif text-2xl text-ink mb-5">More Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherGuides.map((g) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}`}
                className="rounded-2xl border border-hairline bg-surface p-4 hover:border-ink transition-colors space-y-1.5"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                  {g.eyebrow}
                </span>
                <p className="text-sm font-semibold text-ink leading-snug">
                  {g.title}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
