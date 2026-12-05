import { CategoryInfo, CategorySlug } from "@/types/product";

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: "desk-setup",
    name: "Desk Setup & Productivity",
    eyebrow: "Workspace Craft",
    description:
      "Monitor lighting, ergonomic laptop risers, and multi-device keyboards and mice for calmer, focused desks.",
    subcategories: [
      "Monitor Lighting",
      "Laptop Stands",
      "Keyboards & Mice",
    ],
    useCases: ["work-from-home", "study", "desk-setup", "productivity"],
  },
  {
    slug: "smart-home-gadgets",
    name: "Smart Home & Gadgets",
    eyebrow: "Connected Living",
    description:
      "Smart speakers, streaming sticks, indoor security cameras, and practical desk hardware.",
    subcategories: [
      "Smart Speakers",
      "Streaming Devices",
      "Security Cameras",
      "Laptop Stands",
    ],
    useCases: ["smart-home", "entertainment", "bedroom-setup", "work-from-home"],
  },
  {
    slug: "tech-accessories",
    name: "Tech & Charging Accessories",
    eyebrow: "Daily Carry & Power",
    description:
      "USB-C fast chargers, high-capacity power banks, dual-connector storage, and wireless earphones.",
    subcategories: [
      "Fast Chargers",
      "Power Banks",
      "Storage & Drives",
      "Audio & Earphones",
    ],
    useCases: ["travel", "commute", "college", "charging"],
  },
  {
    slug: "home-kitchen",
    name: "Home & Kitchen",
    eyebrow: "Daily Rituals",
    description:
      "Milk frothers, electric kettles, compact choppers, and insulated flasks for everyday Indian kitchens.",
    subcategories: [
      "Coffee & Tea",
      "Electric Kettles",
      "Prep Tools",
      "Insulated Flasks",
    ],
    useCases: ["kitchen", "coffee", "cooking", "hostel"],
  },
  {
    slug: "lifestyle-finds",
    name: "Lifestyle & Everyday Essentials",
    eyebrow: "Modern Living",
    description:
      "Glare-free e-readers, insulated hydration bottles, and adjustable-loft pillows for daily comfort.",
    subcategories: [
      "Reading & E-Ink",
      "Hydration & Carry",
      "Sleep & Comfort",
    ],
    useCases: ["reading", "travel", "bedroom-setup", "fitness"],
  },
  {
    slug: "personal-care",
    name: "Personal Care & Grooming",
    eyebrow: "Self-Care Tools",
    description:
      "Beard and body trimmers, sonic electric toothbrushes, and handheld massagers for daily routines.",
    subcategories: [
      "Grooming & Trimmers",
      "Oral Care",
      "Body Massagers",
    ],
    useCases: ["grooming", "self-care", "recovery", "travel"],
  },
  {
    slug: "budget-finds",
    name: "Everyday Value Finds",
    eyebrow: "Practical Essentials",
    description:
      "Compact, functional everyday tools including Type-C cables, screen cleaners, and digital kitchen scales.",
    subcategories: [
      "Cables & Adapters",
      "Screen Care",
      "Kitchen Tools",
    ],
    useCases: ["budget", "desk-maintenance", "kitchen", "college"],
  },
  {
    slug: "spotlight-finds",
    name: "Spotlight Collection",
    eyebrow: "Selected Finds",
    description:
      "Clever, practical finds—from portable travel kettles and LCD writing pads to study lamps and compact speakers.",
    subcategories: [
      "Travel Gadgets",
      "Study & Desk",
      "Desk Lighting",
      "Compact Audio",
    ],
    useCases: ["gift", "travel", "study", "bedroom-setup"],
  },
];

export const CATEGORY_MAP: Record<CategorySlug, CategoryInfo> = Object.fromEntries(
  CATEGORIES.map((cat) => [cat.slug, cat])
) as Record<CategorySlug, CategoryInfo>;

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export const USE_CASE_FILTERS = [
  { id: "work-from-home", label: "Work From Home" },
  { id: "gift", label: "Gift Ideas" },
  { id: "study", label: "Study & College" },
  { id: "travel", label: "Travel" },
  { id: "kitchen", label: "Kitchen & Coffee" },
  { id: "bedroom-setup", label: "Bedroom Setup" },
] as const;
