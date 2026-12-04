import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProductCard } from "@/components/ProductCard";
import { ProductVisual } from "@/components/ProductVisual";
import { SectionHeader } from "@/components/SectionHeader";
import { CATEGORIES } from "@/data/categories";
import { GUIDES } from "@/data/guides";
import { getAllProducts } from "@/lib/products-store";
import { siteConfig } from "@/config/site";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const allProducts = await getAllProducts();

  const trendingProducts = allProducts.filter((p) => p.isTrending).slice(0, 4);
  const viralProducts = allProducts.filter((p) => p.isViral).slice(0, 4);
  const popularThisWeek = allProducts.filter((p) => p.isPopularThisWeek).slice(0, 4);
  const budgetFinds = allProducts
    .filter((p) => p.isBudgetFind || p.category === "budget-finds")
    .slice(0, 4);
  const recentlyAdded = allProducts.slice(0, 4);
  const featuredGuides = GUIDES.slice(0, 3);

  const heroPicks = allProducts.slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.url}/discover?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <AnnouncementBar />
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-hairline bg-canvas">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-secondary">
                  <Sparkles className="w-3.5 h-3.5 text-accent" />
                  <span>Curated Product Discovery for India</span>
                </div>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ink tracking-tight leading-[1.06]">
                  Discover Things You Didn&apos;t Know You Needed.
                </h1>

                <p className="text-base sm:text-lg text-ink-secondary max-w-xl leading-relaxed">
                  Explore practical gadgets, workspace upgrades, and everyday
                  essentials worth discovering.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/discover?filter=trending"
                    className="inline-flex items-center gap-2 rounded-full bg-dark px-7 py-3.5 text-sm font-medium text-canvas hover:bg-accent transition-colors"
                  >
                    <span>Explore Trending Finds</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/guides"
                    className="inline-flex items-center gap-2 rounded-full border border-hairline-strong bg-surface px-6 py-3.5 text-sm font-medium text-ink hover:border-ink transition-colors"
                  >
                    <span>Read Buying Guides</span>
                  </Link>
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sage" />
                    Curated for India
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sage" />
                    Balanced highlights &amp; trade-offs
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-ink-secondary">
                    · {allProducts.length} Amazon.in products indexed
                  </span>
                </div>
              </div>

              {/* Right Visual Collage */}
              <div className="lg:col-span-6">
                <div className="grid grid-cols-2 gap-4">
                  {heroPicks[0] && (
                    <Link
                      href={`/product/${heroPicks[0].slug}`}
                      className="group col-span-2 relative aspect-[16/9] rounded-2xl overflow-hidden border border-hairline bg-subtle"
                    >
                      <ProductVisual
                        src={heroPicks[0].imageUrl}
                        alt={heroPicks[0].name}
                        category={heroPicks[0].category}
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        variant="hero"
                        className="transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark/75 via-dark/25 to-transparent p-5 flex items-end justify-between gap-4">
                        <div>
                          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-canvas/80">
                            Featured Pick
                          </span>
                          <p className="text-sm sm:text-base font-medium text-white mt-0.5">
                            {heroPicks[0].name}
                          </p>
                        </div>
                        <span className="rounded-full bg-white/95 p-2 text-ink shrink-0">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                    </Link>
                  )}

                  {heroPicks.slice(1, 3).map((item) => (
                    <Link
                      key={item.id}
                      href={`/product/${item.slug}`}
                      className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-hairline bg-subtle"
                    >
                      <ProductVisual
                        src={item.imageUrl}
                        alt={item.name}
                        category={item.category}
                        sizes="(max-width: 1024px) 50vw, 25vw"
                        variant="hero"
                        className="transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark/75 via-dark/20 to-transparent p-4">
                        <p className="text-xs sm:text-sm font-medium text-white line-clamp-1">
                          {item.name}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trending Now */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <SectionHeader
            eyebrow="Featured Picks"
            title="Trending Now"
            description="Practical everyday upgrades and workspace essentials worth exploring."
            href="/discover?filter=trending"
            linkLabel="View all trending"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Viral Amazon Finds */}
        <section className="border-y border-hairline bg-subtle/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <SectionHeader
              eyebrow="Everyday Favorites"
              title="Viral Amazon Finds"
              description="Standout objects people frequently share and recommend for practical daily use."
              href="/category/viral-products"
              linkLabel="Explore viral finds"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {viralProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Shop by Category */}
        <section
          id="categories"
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20"
        >
          <SectionHeader
            eyebrow="Curated Shelves"
            title="Shop by Category"
            description="Browse eight focused collections built around how you work, live, and unwind."
            href="/discover"
            linkLabel="Open full catalogue"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((category) => {
              const count = allProducts.filter(
                (p) => p.category === category.slug
              ).length;
              return (
                <Link
                  key={category.slug}
                  href={`/category/${category.slug}`}
                  className="group rounded-2xl border border-hairline bg-surface p-6 hover:border-ink hover:shadow-[0_10px_28px_-14px_rgba(20,20,19,0.12)] transition-all duration-300 flex flex-col justify-between min-h-[156px]"
                >
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                      {category.eyebrow}
                    </span>
                    <h3 className="mt-1.5 text-lg font-semibold text-ink group-hover:text-accent transition-colors">
                      {category.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-ink-secondary line-clamp-2 leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-hairline flex items-center justify-between text-xs font-medium text-ink-muted group-hover:text-ink transition-colors">
                    <span>
                      {count} {count === 1 ? "find" : "finds"}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Buying Guides Section */}
        <section className="border-y border-hairline bg-subtle/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <SectionHeader
              eyebrow="Editorial Guides"
              title="Buying & Setup Guides"
              description="Practical checklists and comparisons to help you pick the right tool before you buy."
              href="/guides"
              linkLabel="Read all 10 guides"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredGuides.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/guides/${guide.slug}`}
                  className="group rounded-2xl border border-hairline bg-surface p-6 flex flex-col justify-between hover:border-ink transition-all duration-300"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-semibold uppercase tracking-[0.14em] text-accent">
                        {guide.eyebrow}
                      </span>
                      <span className="inline-flex items-center gap-1 text-ink-muted">
                        <Clock className="w-3 h-3" />
                        {guide.readingTime}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl text-ink leading-snug group-hover:text-accent transition-colors">
                      {guide.title}
                    </h3>
                    <p className="text-sm text-ink-secondary line-clamp-3 leading-relaxed">
                      {guide.summary}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-hairline flex items-center justify-between text-xs font-semibold text-ink group-hover:text-accent">
                    <span>Read guide</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Popular This Week */}
        <section className="bg-canvas">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <SectionHeader
              eyebrow="Editor's Selection"
              title="Popular This Week"
              description="Curated discoveries across desk setups, kitchen rituals, and daily carry."
              href="/discover?filter=featured"
              linkLabel="View featured picks"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {popularThisWeek.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Budget Finds */}
        <section className="border-y border-hairline bg-subtle/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <SectionHeader
              eyebrow="High-Value Picks"
              title="Budget Finds"
              description="Thoughtful everyday upgrades designed to deliver practical utility."
              href="/category/budget-finds"
              linkLabel="See all budget finds"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {budgetFinds.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Recently Added Products */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <SectionHeader
            eyebrow="Freshly Curated"
            title="Recently Added"
            description="The newest additions to our discovery index, complete with key features and trade-offs."
            href="/discover?sort=newest"
            linkLabel="Browse newest"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentlyAdded.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Editorial Product Discovery Banner */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 lg:pb-20 pt-2">
          <div className="rounded-3xl bg-dark text-canvas px-6 py-12 sm:px-12 lg:px-16 lg:py-16 overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300/90">
                  Our Curation Standard
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.1] text-white">
                  Less scrolling through endless listings. More objects worth keeping.
                </h2>
                <p className="text-sm sm:text-base text-canvas/75 max-w-xl leading-relaxed">
                  Trove Hunt exists to filter out the noise. Every product page
                  breaks down what a product does well, what to keep in mind,
                  and links you straight to Amazon.in to check live details.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href="/discover"
                    className="inline-flex items-center gap-2 rounded-full bg-canvas px-6 py-3 text-sm font-medium text-ink hover:bg-white transition-colors"
                  >
                    <span>Explore Full Catalogue</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-canvas hover:bg-white/10 transition-colors"
                  >
                    <span>About Trove Hunt</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-4 text-left">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="font-serif text-3xl text-white">08</p>
                  <p className="mt-1 text-xs text-canvas/70 leading-relaxed">
                    Focused lifestyle &amp; tech categories curated for India
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="font-serif text-3xl text-white">{GUIDES.length}</p>
                  <p className="mt-1 text-xs text-canvas/70 leading-relaxed">
                    Practical buying &amp; setup guides for everyday shoppers
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 col-span-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-amber-300/90">
                    Price &amp; Link Policy
                  </p>
                  <p className="mt-1.5 text-xs text-canvas/75 leading-relaxed">
                    We do not invent prices or ratings. Outbound product buttons
                    link directly to Amazon.in for live pricing and stock.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
