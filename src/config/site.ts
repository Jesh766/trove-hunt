import { Product } from "@/types/product";

const rawTrackingId = (process.env.NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG || "").trim();

export const siteConfig = {
  name: "Trove Hunt",
  wordmark: "trove hunt.",
  tagline: "Curated Amazon.in Product Discovery",
  description:
    "Discover curated Amazon India products, clever gadgets, and everyday essentials worth exploring.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://trovehunt.in",
  locale: "en_IN",
  country: "India",
  currency: "INR",
  currencySymbol: "₹",
  affiliate: {
    marketplace: "Amazon.in",
    marketplaceUrl: "https://www.amazon.in/",
    associatesPortal: "https://affiliate-program.amazon.in/",
    disclosureShort: "As an Amazon Associate I earn from qualifying purchases.",
    disclosureBanner:
      "Curated for India · Transparent Amazon.in product discovery with zero fake pricing.",
    trackingId: rawTrackingId,
    isTrackingConfigured:
      rawTrackingId.length > 0 &&
      !rawTrackingId.includes("INSERT") &&
      !rawTrackingId.includes("placeholder"),
  },
  contact: {
    email: "hello@trovehunt.in",
    location: "Bengaluru, India",
  },
  navLinks: [
    { label: "Discover", href: "/discover" },
    { label: "Trending", href: "/discover?filter=trending" },
    { label: "Viral Finds", href: "/category/viral-products" },
    { label: "Desk Setup", href: "/category/desk-setup" },
    { label: "Budget Finds", href: "/category/budget-finds" },
    { label: "About", href: "/about" },
  ],
  footerLinks: {
    explore: [
      { label: "All Discoveries", href: "/discover" },
      { label: "Trending Gadgets", href: "/category/trending-gadgets" },
      { label: "Viral Products", href: "/category/viral-products" },
      { label: "Desk Setup", href: "/category/desk-setup" },
      { label: "Home & Kitchen", href: "/category/home-kitchen" },
      { label: "Budget Finds", href: "/category/budget-finds" },
    ],
    company: [
      { label: "About Trove Hunt", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Admin Studio", href: "/admin" },
    ],
    legal: [
      { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
} as const;

/**
 * Returns a configured affiliate URL ONLY when either:
 * 1) The product has an explicit verified affiliateUrl stored, OR
 * 2) A valid NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG is configured in the environment.
 * Never claims a plain Amazon product URL is an affiliate link.
 */
export function resolveAffiliateUrl(product: Pick<Product, "amazonProductUrl" | "affiliateUrl">): string | null {
  if (product.affiliateUrl && product.affiliateUrl.trim().length > 0) {
    return product.affiliateUrl.trim();
  }
  if (!siteConfig.affiliate.isTrackingConfigured) {
    return null;
  }
  try {
    const url = new URL(product.amazonProductUrl);
    url.searchParams.set("tag", siteConfig.affiliate.trackingId);
    return url.toString();
  } catch {
    return null;
  }
}
