import { CategoryInfo, CategorySlug } from "@/types/product";

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: "trending-gadgets",
    name: "Trending Gadgets",
    eyebrow: "Clever Hardware",
    description:
      "Smart everyday tools and compact hardware currently capturing attention across creator desks and tech feeds.",
  },
  {
    slug: "tech-accessories",
    name: "Tech Accessories",
    eyebrow: "Daily Carry & Power",
    description:
      "Precision-built chargers, docks, and minimalist carry essentials designed to declutter your devices.",
  },
  {
    slug: "home-kitchen",
    name: "Home & Kitchen",
    eyebrow: "Elevated Rituals",
    description:
      "Thoughtful kitchen upgrades and tactile home objects that turn daily routines into quiet moments.",
  },
  {
    slug: "lifestyle-finds",
    name: "Lifestyle Finds",
    eyebrow: "Modern Living",
    description:
      "Well-crafted travel, wellness, and living companions that balance utility with understated design.",
  },
  {
    slug: "desk-setup",
    name: "Desk Setup",
    eyebrow: "Workspace Craft",
    description:
      "Lighting, cable architecture, and tactile desk tools for calmer, sharper focus.",
  },
  {
    slug: "personal-care",
    name: "Personal Care",
    eyebrow: "Clean & Considered",
    description:
      "Compact grooming, hygiene, and self-care devices built with clean materials and quiet performance.",
  },
  {
    slug: "budget-finds",
    name: "Budget Finds",
    eyebrow: "High-Value Picks",
    description:
      "Clever, surprisingly well-made everyday essentials that deliver outsized utility without the markup.",
  },
  {
    slug: "viral-products",
    name: "Viral Products",
    eyebrow: "Internet Favorites",
    description:
      "Standout finds people keep sharing, unboxing, and recommending — vetted for real-world usefulness.",
  },
];

export const CATEGORY_MAP: Record<CategorySlug, CategoryInfo> = Object.fromEntries(
  CATEGORIES.map((cat) => [cat.slug, cat])
) as Record<CategorySlug, CategoryInfo>;

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
