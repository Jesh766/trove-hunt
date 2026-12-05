export type CategorySlug =
  | "smart-home-gadgets"
  | "tech-accessories"
  | "home-kitchen"
  | "lifestyle-finds"
  | "desk-setup"
  | "personal-care"
  | "budget-finds"
  | "spotlight-finds";

export type VerificationStatus = "verified" | "partial" | "unverified";

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  description: string;
  eyebrow: string;
  subcategories: string[];
  useCases: string[];
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  asin: string | null;
  category: CategorySlug;
  subcategory: string;
  useCases: string[];
  giftFor: string[];
  tags: string[];
  shortDescription: string;
  fullDescription: string;
  features: string[];
  pros: string[];
  cons: string[];
  amazonProductUrl: string;
  affiliateUrl: string | null;
  imageUrl: string | null;
  imageSource?: string | null;
  price: number | null;
  originalPrice: number | null;
  currency: "INR";
  availability: string | null;
  rating: number | null;
  reviewCount: number | null;
  isFeatured: boolean;
  isTrending: boolean;
  isViral: boolean;
  isPopularThisWeek: boolean;
  isBudgetFind: boolean;
  dateAdded: string;
  lastVerified: string | null;
  verificationStatus: VerificationStatus;
  verificationSource?: string | null;
}

export type ProductInput = Omit<Product, "id" | "dateAdded">;

export interface ProductFilterOptions {
  query?: string;
  category?: CategorySlug | "all";
  subcategory?: string;
  useCase?: string;
  filter?: "all" | "selected" | "featured" | "spotlight" | "budget" | "trending" | "viral";
  sort?: "newest" | "price-asc" | "price-desc";
}
