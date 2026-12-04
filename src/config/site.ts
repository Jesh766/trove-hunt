import { Product } from "@/types/product";

const rawTrackingId = (process.env.NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG || "").trim();

export const siteConfig = {
  name: "Trove Hunt",
  wordmark: "trove hunt.",
  tagline: "Curated Product Discovery & Guides for India",
  description:
    "Discover everyday gadgets, desk setup essentials, and practical buying guides curated for shoppers in India.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://trovehunt.vercel.app",
  locale: "en_IN",
  country: "India",
  currency: "INR",
  currencySymbol: "₹",
  affiliate: {
    marketplace: "Amazon.in",
    marketplaceUrl: "https://www.amazon.in/",
    associatesPortal: "https://affiliate-program.amazon.in/",
    disclosureShort:
      "Affiliate links (including Amazon Associates India) are planned for the future. Outbound product links currently go directly to Amazon.in as standard non-affiliate links.",
    disclosureBanner:
      "Curated for India · Affiliate links are planned for the future — links currently go directly to Amazon.in.",
    trackingId: rawTrackingId,
    isTrackingConfigured:
      rawTrackingId.length > 0 &&
      !rawTrackingId.includes("INSERT") &&
      !rawTrackingId.includes("placeholder"),
  },
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "jayshilthakkar007@gmail.com",
    location: "India",
  },
  navLinks: [
    { label: "Discover", href: "/discover" },
    { label: "Guides", href: "/guides" },
    { label: "Trending", href: "/discover?filter=trending" },
    { label: "Desk Setup", href: "/category/desk-setup" },
    { label: "Budget Finds", href: "/category/budget-finds" },
    { label: "About", href: "/about" },
  ],
  footerLinks: {
    explore: [
      { label: "All Discoveries", href: "/discover" },
      { label: "Buying Guides", href: "/guides" },
      { label: "Trending Gadgets", href: "/category/trending-gadgets" },
      { label: "Viral Products", href: "/category/viral-products" },
      { label: "Desk Setup", href: "/category/desk-setup" },
      { label: "Home & Kitchen", href: "/category/home-kitchen" },
    ],
    company: [
      { label: "About Trove Hunt", href: "/about" },
      { label: "Contact Us", href: "/contact" },
    ],
    legal: [
      { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
} as const;

export function resolveAffiliateUrl(
  product: Pick<Product, "amazonProductUrl" | "affiliateUrl">
): string | null {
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
