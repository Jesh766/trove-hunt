import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { FloatingAssistantButton } from "@/components/FloatingAssistantButton";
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

const HOMEPAGE_AI_PROMPTS = [
  "Find the best phone under ₹50,000.",
  "Help me choose a gift.",
  "Upgrade my desk setup.",
  "Find useful gadgets under ₹1,000.",
  "Compare products before I buy.",
];

export default async function HomePage() {
  const allProducts = await getAllProducts();

  const editorsDiscoveries = allProducts.filter((p) => p.isTrending).slice(0, 4);
  const worthExploring = allProducts.filter((p) => p.isViral).slice(0, 4);
  const usefulEverydayPicks = allProducts.filter((p) => p.isPopularThisWeek).slice(0, 4);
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
                  essentials—or ask Trove AI to match products to your needs.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/assistant"
                    className="inline-flex items-center gap-2 rounded-full bg-dark px-7 py-3.5 text-sm font-medium text-canvas hover:bg-accent transition-colors"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Ask Trove AI</span>
                  </Link>
                  <Link
                    href="/discover"
                    className="inline-flex items-center gap-2 rounded-full border border-hairline-strong bg-surface px-6 py-3.5 text-sm font-medium text-ink hover:border-ink transition-colors"
                  >
                    <span>Explore Curated Finds</span>
                    <ArrowRight className="w-4 h-4" />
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

        {/* Prominent Trove AI Shopping Assistant Section */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 lg:pt-16">
          <div className="rounded-3xl border border-hairline bg-surface p-6 sm:p-10 lg:p-12 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                  <Sparkles className="w-3.5 h-3.5" />
                  Trove AI · Your Shopping Guide
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-ink tracking-tight leading-[1.1]">
                  Not sure what to buy? Just ask.
                </h2>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  Tell Trove AI what you&apos;re looking for, your budget and
                  what matters to you. Discover products that actually fit your
                  needs.
                </p>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <form
                  action="/assistant"
                  method="GET"
                  className="flex flex-col sm:flex-row gap-2.5"
                >
                  <label htmlFor="homepage-ai-query" className="sr-only">
                    Ask Trove AI what you want to buy
                  </label>
                  <input
                    id="homepage-ai-query"
                    name="q"
                    type="text"
                    placeholder="e.g. Useful desk gadgets for work from home..."
                    className="flex-1 rounded-full border border-hairline-strong bg-canvas px-5 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-dark px-6 py-3 text-sm font-medium text-canvas hover:bg-accent transition-colors shrink-0"
                  >
                    <span>Ask Trove AI</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                <div className="flex flex-wrap gap-2">
                  {HOMEPAGE_AI_PROMPTS.map((prompt) => (
                    <Link
                      key={prompt}
                      href={`/assistant?q=${encodeURIComponent(prompt)}`}
                      className="rounded-full bg-subtle border border-hairline px-3 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink hover:border-ink transition-colors"
                    >
                      {prompt}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Editor's Discoveries */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <SectionHeader
            eyebrow="Editor's Discoveries"
            title="Curated Highlights"
            description="Practical everyday upgrades and workspace essentials selected for daily utility."
            href="/discover?filter=trending"
            linkLabel="View all editor's picks"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {editorsDiscoveries.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Worth Exploring */}
        <section className="border-y border-hairline bg-subtle/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <SectionHeader
              eyebrow="Editor's Spotlight"
              title="Worth Exploring"
              description="Compact travel, study, and home items designed to solve everyday friction."
              href="/category/viral-products"
              linkLabel="Explore spotlight"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {worthExploring.map((product) => (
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
            title="Browse by Category"
            description="Explore eight structured collections built around how you work, live, and unwind."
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
              description="Practical comparisons, drawbacks, and pre-purchase checklists to help you choose well."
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

        {/* Useful Everyday Picks */}
        <section className="bg-canvas">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <SectionHeader
              eyebrow="Editor's Selection"
              title="Useful Everyday Picks"
              description="Curated discoveries across desk setups, kitchen rituals, and daily carry."
              href="/discover?filter=featured"
              linkLabel="View featured picks"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {usefulEverydayPicks.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Budget Finds */}
        <section className="border-y border-hairline bg-subtle/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <SectionHeader
              eyebrow="Everyday Value"
              title="Budget-Friendly Finds"
              description="Thoughtful everyday upgrades designed to deliver practical utility."
              href="/category/budget-finds"
              linkLabel="See all value finds"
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
            eyebrow="Recently Indexed"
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
                    href="/assistant"
                    className="inline-flex items-center gap-2 rounded-full bg-canvas px-6 py-3 text-sm font-medium text-ink hover:bg-white transition-colors"
                  >
                    <span>Ask Trove AI</span>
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
                    Structured categories with subcategories &amp; use-case filters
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

      <FloatingAssistantButton />
      <Footer />
    </div>
  );
}
