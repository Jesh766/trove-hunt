import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Check,
  Clock,
  ExternalLink,
  Flame,
  Info,
  Minus,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProductCard, formatInr } from "@/components/ProductCard";
import { resolveAffiliateUrl, siteConfig } from "@/config/site";
import { CATEGORY_MAP } from "@/data/categories";
import { getAllProducts, getProductBySlug } from "@/lib/products-store";

export const dynamic = "force-dynamic";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }

  const imageSrc = product.imageUrl || "/images/product-placeholder.svg";

  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} | ${siteConfig.name}`,
      description: product.shortDescription,
      images: [{ url: imageSrc }],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const allProducts = await getAllProducts();
  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  const category = CATEGORY_MAP[product.category];
  const hasVerifiedPrice = product.price !== null && product.price > 0;
  const imageSrc = product.imageUrl || "/images/product-placeholder.svg";
  const effectiveAffiliateUrl = resolveAffiliateUrl(product);

  const displayDate = product.lastVerified || product.dateAdded;
  const formattedUpdated = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(displayDate));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    ...(product.asin ? { sku: product.asin } : {}),
    image: imageSrc.startsWith("http")
      ? imageSrc
      : `${siteConfig.url}${imageSrc}`,
    category: category?.name ?? product.category,
    ...(hasVerifiedPrice
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price: product.price,
            url: effectiveAffiliateUrl || product.amazonProductUrl,
          },
        }
      : {}),
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-14">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-ink-muted">
          <Link
            href="/discover"
            className="inline-flex items-center gap-1.5 hover:text-ink transition-colors font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Discover
          </Link>
          <span>/</span>
          <Link
            href={`/category/${product.category}`}
            className="hover:text-ink transition-colors"
          >
            {category?.name ?? product.category}
          </Link>
          <span>/</span>
          <span className="text-ink truncate max-w-[200px] sm:max-w-xs">
            {product.name}
          </span>
        </nav>

        {/* Main Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Product Image */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-hairline bg-subtle">
              <Image
                src={imageSrc}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {product.asin && (
                <span className="absolute top-4 right-4 rounded-full bg-surface/95 backdrop-blur-sm border border-hairline px-3 py-1 text-[11px] font-mono text-ink-secondary">
                  ASIN: {product.asin}
                </span>
              )}
            </div>
          </div>

          {/* Right: Editorial Details & Affiliate CTA */}
          <div className="lg:col-span-6 space-y-7">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/category/${product.category}`}
                  className="text-xs font-semibold uppercase tracking-[0.16em] text-accent hover:text-accent-hover transition-colors"
                >
                  {category?.name ?? product.category}
                </Link>
                {product.isTrending && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-dark px-2.5 py-0.5 text-[11px] font-medium text-canvas">
                    <Flame className="w-3 h-3 text-amber-300" />
                    Trending
                  </span>
                )}
                {product.isFeatured && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-subtle border border-hairline px-2.5 py-0.5 text-[11px] font-medium text-ink">
                    <Sparkles className="w-3 h-3 text-accent" />
                    Featured
                  </span>
                )}
                <span className="inline-flex items-center gap-1 rounded-full bg-subtle border border-hairline px-2.5 py-0.5 text-[11px] font-medium text-ink-secondary capitalize">
                  <ShieldCheck className="w-3 h-3 text-sage" />
                  {product.verificationStatus === "verified"
                    ? "Fully Verified"
                    : product.verificationStatus === "partial"
                      ? "ASIN & URL Verified"
                      : "Unverified"}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ink tracking-tight leading-[1.08]">
                {product.name}
              </h1>

              <p className="text-base text-ink-secondary leading-relaxed">
                {product.shortDescription}
              </p>
            </div>

            {/* Price & Affiliate CTA Box */}
            <div className="rounded-2xl border border-hairline bg-surface p-6 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                {hasVerifiedPrice ? (
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-2xl font-semibold text-ink">
                      {formatInr(product.price!)}
                    </span>
                    {product.originalPrice &&
                      product.originalPrice > product.price! && (
                        <span className="text-sm text-ink-muted line-through">
                          {formatInr(product.originalPrice)}
                        </span>
                      )}
                  </div>
                ) : (
                  <div className="space-y-0.5">
                    <p className="text-sm font-medium text-ink">
                      Live pricing on Amazon.in
                    </p>
                    <p className="text-xs text-ink-muted">
                      Prices &amp; availability are verified directly on Amazon.in.
                    </p>
                  </div>
                )}

                <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                  <Clock className="w-3.5 h-3.5" />
                  Verified {formattedUpdated}
                </span>
              </div>

              {product.availability && (
                <p className="text-xs font-medium text-sage">
                  Availability: {product.availability}
                </p>
              )}

              {effectiveAffiliateUrl ? (
                <a
                  href={effectiveAffiliateUrl}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-dark px-7 py-4 text-sm font-semibold text-canvas hover:bg-accent transition-colors"
                >
                  <span>View on Amazon</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <div className="space-y-3">
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-subtle border border-hairline-strong px-7 py-4 text-sm font-semibold text-ink-muted cursor-not-allowed"
                  >
                    <span>Affiliate Link Pending (Tracking ID Not Configured)</span>
                  </button>
                  <a
                    href={product.amazonProductUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-hairline-strong bg-surface px-6 py-3 text-xs font-semibold text-ink hover:border-ink transition-colors"
                  >
                    <span>Inspect Product on Amazon.in (Non-Affiliate Link)</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              <p className="flex items-start gap-2 text-[11px] text-ink-muted leading-relaxed">
                <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>
                  {effectiveAffiliateUrl
                    ? `Affiliate link to Amazon.in. ${siteConfig.affiliate.disclosureShort}`
                    : `Configure NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG or a per-product affiliate URL in Admin Studio to enable affiliate links. ${siteConfig.affiliate.disclosureShort}`}
                </span>
              </p>
            </div>

            {/* Full Editorial Description */}
            <div className="space-y-3 pt-2">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Why It&apos;s Worth Discovering
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {product.fullDescription}
              </p>
            </div>

            {/* Key Features */}
            {product.features.length > 0 && (
              <div className="space-y-3 pt-2">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Key Features
                </h2>
                <ul className="space-y-2.5">
                  {product.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-ink leading-relaxed"
                    >
                      <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-subtle text-ink">
                        <Check className="w-3 h-3" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Pros & Cons */}
            {(product.pros.length > 0 || product.cons.length > 0) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl border border-hairline bg-surface p-5 space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-sage">
                    What We Like
                  </h3>
                  <ul className="space-y-2">
                    {product.pros.map((pro, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs sm:text-sm text-ink-secondary leading-relaxed"
                      >
                        <Check className="w-4 h-4 text-sage shrink-0 mt-0.5" />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-hairline bg-surface p-5 space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                    Keep in Mind
                  </h3>
                  <ul className="space-y-2">
                    {product.cons.map((con, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs sm:text-sm text-ink-secondary leading-relaxed"
                      >
                        <Minus className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 lg:mt-24 pt-12 border-t border-hairline">
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                  More in {category?.name}
                </span>
                <h2 className="font-serif text-3xl text-ink mt-1">
                  Related Discoveries
                </h2>
              </div>
              <Link
                href={`/category/${product.category}`}
                className="text-sm font-medium text-ink hover:text-accent transition-colors"
              >
                View category →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
