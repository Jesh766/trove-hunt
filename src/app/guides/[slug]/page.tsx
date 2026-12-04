import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Clock } from "lucide-react";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORY_MAP } from "@/data/categories";
import { GUIDES, getGuideBySlug } from "@/data/guides";
import { getAllProducts } from "@/lib/products-store";

export const dynamic = "force-dynamic";

interface GuideDetailProps {
  params: Promise<{ slug: string }>;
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

        <article className="space-y-8">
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
          </header>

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
