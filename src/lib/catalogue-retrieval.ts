import { GUIDES, GuideArticle } from "@/data/guides";
import { getAllProducts } from "@/lib/products-store";
import { Product } from "@/types/product";

export interface ParsedShoppingIntent {
  rawQuery: string;
  budgetInr: number | null;
  isComparison: boolean;
  isGift: boolean;
  recipient: string | null;
  keywords: string[];
  outOfCatalogueCategory: string | null;
  needsClarification: boolean;
}

export interface RetrievedMatch {
  product: Product;
  score: number;
  matchReason: string;
}

export interface RetrievalResult {
  intent: ParsedShoppingIntent;
  matches: RetrievedMatch[];
  relatedGuides: GuideArticle[];
  totalCatalogueCount: number;
}

const OUT_OF_CATALOGUE_PATTERNS: { pattern: RegExp; label: string }[] = [
  { pattern: /\b(smartphone|smartphones|phone|phones|mobile|iphone|android phone)\b/i, label: "smartphones" },
  { pattern: /\b(smartwatch|smartwatches|smart watch|fitness band)\b/i, label: "smartwatches" },
  { pattern: /\b(over-ear|anc headphones|wireless headphones|gaming headset)\b/i, label: "over-ear or ANC headphones (we currently only index neckband earphones and speakers)" },
  { pattern: /\b(laptop|macbook|notebook pc|desktop pc|monitor)(?!\s*(?:light|bar|lamp|stand|riser|holder|mount|accessory|accessories))\b/i, label: "laptops or monitors (we currently index laptop stands, monitor light bars, and keyboards/mice)" },
];

const RECIPIENT_KEYWORDS = [
  "brother",
  "sister",
  "girlfriend",
  "boyfriend",
  "friend",
  "student",
  "parents",
  "colleague",
  "dad",
  "mom",
];

const STOPWORDS = new Set([
  "the", "a", "an", "for", "my", "to", "of", "in", "on", "with", "and", "or",
  "is", "are", "was", "i", "me", "you", "want", "need", "looking", "find",
  "best", "good", "suggest", "recommend", "buy", "help", "me", "choose",
  "under", "below", "around", "budget", "rs", "inr", "rupees", "something",
  "useful", "things", "product", "products", "compare", "these", "three", "two",
]);

export function parseBudgetInr(text: string): number | null {
  const normalized = text.replace(/,/g, "");
  const kMatch = normalized.match(/(?:under|below|around|budget|rs\.?|₹)?\s*(\d+(?:\.\d+)?)\s*k\b/i);
  if (kMatch) {
    const val = Math.round(Number(kMatch[1]) * 1000);
    return Number.isFinite(val) && val > 0 ? val : null;
  }

  const numMatch = normalized.match(/(?:₹|rs\.?|inr|under|below|budget(?:\s+is)?)\s*(\d{2,6})\b/i);
  if (numMatch) {
    const val = Number(numMatch[1]);
    return Number.isFinite(val) && val > 0 ? val : null;
  }
  return null;
}

export function parseShoppingIntent(
  query: string,
  historyText = ""
): ParsedShoppingIntent {
  const combined = `${historyText} ${query}`.trim();

  const budgetInr = parseBudgetInr(query) ?? parseBudgetInr(historyText);
  const isComparison = /\b(compare|comparison|vs|versus|difference between)\b/i.test(query);
  const isGift = /\b(gift|present|birthday|anniversary|surprise)\b/i.test(combined);

  const recipient =
    RECIPIENT_KEYWORDS.find((r) => new RegExp(`\\b${r}\\b`, "i").test(combined)) ||
    null;

  // Check if query specifically asks for a category not in our catalogue
  const outMatch = OUT_OF_CATALOGUE_PATTERNS.find((p) => p.pattern.test(query));
  const outOfCatalogueCategory = outMatch ? outMatch.label : null;

  const tokens = combined
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !STOPWORDS.has(t) && !/^\d+$/.test(t));

  const keywords = Array.from(new Set(tokens));

  // Detect broad gift/shopping request without specific interests or product keywords
  const nonRecipientKeywords = keywords.filter(
    (k) => !RECIPIENT_KEYWORDS.includes(k) && k !== "gift" && k !== "birthday"
  );
  const needsClarification =
    !isComparison &&
    !outOfCatalogueCategory &&
    (isGift || /\b(buy|suggest|recommend)\b/i.test(query)) &&
    nonRecipientKeywords.length === 0 &&
    budgetInr === null;

  return {
    rawQuery: query,
    budgetInr,
    isComparison,
    isGift,
    recipient,
    keywords,
    outOfCatalogueCategory,
    needsClarification,
  };
}

function buildMatchReason(
  product: Product,
  intent: ParsedShoppingIntent,
  matchedTerms: string[]
): string {
  const parts: string[] = [];

  if (matchedTerms.length > 0) {
    parts.push(`Matches your interest in ${matchedTerms.slice(0, 3).join(", ")}`);
  } else if (intent.isGift && intent.recipient && product.giftFor.includes(intent.recipient)) {
    parts.push(`Practical gift option for a ${intent.recipient}`);
  } else {
    parts.push(`Fits ${product.subcategory}`);
  }

  if (intent.budgetInr !== null) {
    if (product.price !== null) {
      parts.push(`listed at ₹${product.price.toLocaleString("en-IN")}`);
    } else if (product.isBudgetFind || product.category === "budget-finds") {
      parts.push("categorised under Everyday Value Finds (check live INR price on Amazon.in)");
    } else {
      parts.push("check live INR price on Amazon.in");
    }
  }

  return parts.join(" · ");
}

export async function retrieveCatalogueMatches(
  query: string,
  historyText = "",
  limit = 4
): Promise<RetrievalResult> {
  const products = await getAllProducts();
  const intent = parseShoppingIntent(query, historyText);

  if (intent.outOfCatalogueCategory || intent.needsClarification) {
    const relatedGuides = GUIDES.filter((g) =>
      intent.keywords.some(
        (k) =>
          g.title.toLowerCase().includes(k) ||
          g.summary.toLowerCase().includes(k)
      )
    ).slice(0, 2);

    return {
      intent,
      matches: [],
      relatedGuides,
      totalCatalogueCount: products.length,
    };
  }

  const scored: RetrievedMatch[] = [];

  for (const product of products) {
    let score = 0;
    const matchedTerms: string[] = [];

    const searchableName = product.name.toLowerCase();
    const searchableDesc = `${product.shortDescription} ${product.fullDescription}`.toLowerCase();
    const searchableMeta = [
      product.category,
      product.subcategory,
      ...product.useCases,
      ...product.giftFor,
      ...product.tags,
    ]
      .join(" ")
      .toLowerCase();

    for (const kw of intent.keywords) {
      if (searchableName.includes(kw)) {
        score += 6;
        matchedTerms.push(kw);
      } else if (searchableMeta.includes(kw)) {
        score += 4;
        matchedTerms.push(kw);
      } else if (searchableDesc.includes(kw)) {
        score += 2;
        matchedTerms.push(kw);
      }
    }

    // Synonym / intent boosts
    if (/\b(desk|wfh|work from home|workspace|productivity|office)\b/i.test(query)) {
      if (product.category === "desk-setup" || product.useCases.includes("work-from-home")) {
        score += 5;
      }
    }
    if (/\b(bedroom|room|sleep|lamp|lighting)\b/i.test(query)) {
      if (product.useCases.includes("bedroom-setup")) {
        score += 5;
      }
    }
    if (/\b(college|student|study)\b/i.test(query)) {
      if (product.useCases.includes("study") || product.useCases.includes("college")) {
        score += 5;
      }
    }
    if (/\b(kitchen|coffee|tea|cook)\b/i.test(query)) {
      if (product.category === "home-kitchen" || product.useCases.includes("kitchen")) {
        score += 5;
      }
    }
    if (/\b(tech|gadget|gadgets)\b/i.test(query)) {
      if (
        product.category === "trending-gadgets" ||
        product.category === "tech-accessories" ||
        product.category === "desk-setup"
      ) {
        score += 3;
      }
    }

    if (intent.recipient && product.giftFor.includes(intent.recipient)) {
      score += 4;
    }

    if (intent.budgetInr !== null) {
      if (product.price !== null) {
        if (product.price <= intent.budgetInr) {
          score += 5;
        } else {
          score -= 10; // Over stated budget
        }
      } else if (intent.budgetInr <= 1500 && (product.isBudgetFind || product.category === "budget-finds")) {
        score += 3;
      }
    }

    // Special query: "something useful that I probably don't know about" / discovery
    if (
      score === 0 &&
      /\b(don't know|surprise|unique|interesting|useful|discover|anything)\b/i.test(query)
    ) {
      if (product.isFeatured || product.category === "viral-products") {
        score += 3;
      }
    }

    if (score > 0) {
      scored.push({
        product,
        score,
        matchReason: buildMatchReason(
          product,
          intent,
          Array.from(new Set(matchedTerms))
        ),
      });
    }
  }

  scored.sort((a, b) => b.score - a.score);

  const matches = scored.slice(0, limit);

  const relatedGuides = GUIDES.filter((g) =>
    matches.some((m) => m.product.category === g.category)
  ).slice(0, 2);

  return {
    intent,
    matches,
    relatedGuides,
    totalCatalogueCount: products.length,
  };
}
