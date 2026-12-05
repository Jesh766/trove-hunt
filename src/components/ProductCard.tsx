import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { ProductVisual } from "@/components/ProductVisual";
import { CATEGORY_MAP } from "@/data/categories";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function ProductCard({ product }: ProductCardProps) {
  const category = CATEGORY_MAP[product.category];
  const hasVerifiedPrice = product.price !== null && product.price > 0;

  const discountPercent =
    hasVerifiedPrice &&
    product.originalPrice &&
    product.originalPrice > (product.price ?? 0)
      ? Math.round(
          ((product.originalPrice - (product.price ?? 0)) /
            product.originalPrice) *
            100
        )
      : null;

  return (
    <article className="group flex flex-col bg-surface rounded-2xl border border-hairline overflow-hidden hover:border-hairline-strong hover:shadow-[0_12px_32px_-12px_rgba(20,20,19,0.08)] transition-all duration-300">
      {/* Image Frame */}
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-[4/3] w-full bg-subtle overflow-hidden block"
      >
        <ProductVisual
          src={product.imageUrl}
          alt={product.name}
          category={product.category}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          variant="card"
          className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />

        {/* Top-left Editorial Label */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.isFeatured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-surface/95 backdrop-blur-sm border border-hairline px-2.5 py-1 text-[11px] font-medium text-ink">
              <Sparkles className="w-3 h-3 text-accent" />
              Featured
            </span>
          )}
          {!product.isFeatured && product.isTrending && (
            <span className="inline-flex items-center gap-1 rounded-full bg-dark/90 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-canvas">
              Editor&apos;s Pick
            </span>
          )}
        </div>

        {/* Top-right Verification Label */}
        {product.verificationStatus === "unverified" && (
          <span
            title="Product details awaiting manual check"
            className="absolute top-3 right-3 rounded-full bg-surface/90 backdrop-blur-sm border border-hairline px-2.5 py-0.5 text-[10px] font-medium text-ink-muted"
          >
            Unverified
          </span>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center justify-between gap-2 mb-2">
          <Link
            href={`/category/${product.category}`}
            className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent hover:text-accent-hover transition-colors"
          >
            {category?.name ?? product.category}
          </Link>
        </div>

        <Link href={`/product/${product.slug}`} className="group/title">
          <h3 className="text-base font-semibold text-ink leading-snug group-hover/title:text-accent transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        <p className="mt-2 text-sm text-ink-secondary leading-relaxed line-clamp-2 flex-1">
          {product.shortDescription}
        </p>

        {/* Price / Footer */}
        <div className="mt-5 pt-4 border-t border-hairline flex items-center justify-between gap-3">
          <div>
            {hasVerifiedPrice ? (
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-base font-semibold text-ink">
                  {formatInr(product.price!)}
                </span>
                {product.originalPrice &&
                  product.originalPrice > product.price! && (
                    <span className="text-xs text-ink-muted line-through">
                      {formatInr(product.originalPrice)}
                    </span>
                  )}
                {discountPercent && (
                  <span className="text-[11px] font-semibold text-sage">
                    {discountPercent}% off
                  </span>
                )}
              </div>
            ) : (
              <span className="text-xs font-medium text-ink-muted">
                Check price on Amazon.in
              </span>
            )}
          </div>

          <Link
            href={`/product/${product.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-accent transition-colors shrink-0"
          >
            <span>View Product</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
