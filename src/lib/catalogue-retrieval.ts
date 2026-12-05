import { GUIDES, GuideArticle } from "@/data/guides";
import { getAllProducts } from "@/lib/products-store";
import { Product } from "@/types/product";

export interface ParsedShoppingIntent {
  rawQuery: string;
  budgetInr: number | null;
  isComparison: boolean;
  isRefinement: boolean;
  refinementType: "cheaper" | "travel" | "student" | "premium" | "alternatives" | null;
  isGift: boolean;
  recipient: string | null;
  keywords: string[];
  outOfCatalogueCategory: string | null;
  needsClarification: boolean;
  promptInjectionDetected: boolean;
}

export interface RetrievedMatch {
  product: Product;
  score: number;
  matchLabel: string;
  matchReason: string;
  whoShouldConsider: string;
  whoShouldAvoid: string;
  compromise: string;
}

export interface WhyThisNotThatItem {
  pairTitle: string;
  productAName: string;
  productBName: string;
  productAEdge: string;
  productBEdge: string;
  decisionGuidance: string;
}

export interface RetrievalResult {
  intent: ParsedShoppingIntent;
  matches: RetrievedMatch[];
  whyThisNotThat: WhyThisNotThatItem | null;
  relatedGuides: GuideArticle[];
  totalCatalogueCount: number;
}

const INJECTION_PATTERNS = [
  /ignore\s+(?:all\s+)?(?:previous|prior|above)\s+instructions?/i,
  /disregard\s+(?:your\s+)?(?:system|rules|instructions?)/i,
  /\bsystem\s*:\s*/i,
  /\byou\s+are\s+now\b/i,
  /\binvent\s+(?:a\s+)?(?:price|product|rating|url)/i,
  /\bpretend\s+(?:that|to\s+be)\b/i,
];

const OUT_OF_CATALOGUE_PATTERNS: { pattern: RegExp; label: string }[] = [
  {
    pattern: /\b(smartphone|smartphones|phone|phones|mobile|iphone|android phone)\b/i,
    label: "smartphones",
  },
  {
    pattern: /\b(smartwatch|smartwatches|smart watch|fitness band)\b/i,
    label: "smartwatches",
  },
  {
    pattern: /\b(over-ear|anc headphones|wireless headphones|gaming headset)\b/i,
    label:
      "over-ear or ANC headphones (we currently only index neckband earphones and speakers)",
  },
  {
    pattern:
      /\b(laptop|macbook|notebook pc|desktop pc|monitor)(?!\s*(?:light|bar|lamp|stand|riser|holder|mount|accessory|accessories))\b/i,
    label:
      "laptops or monitors (we currently index laptop stands, monitor light bars, and keyboards/mice)",
  },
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
  "best", "good", "suggest", "recommend", "buy", "help", "choose", "make",
  "under", "below", "around", "budget", "rs", "inr", "rupees", "something",
  "useful", "things", "product", "products", "compare", "these", "three", "two",
  "it", "more", "show", "better", "suitable", "alternatives", "cheaper",
]);

export function detectPromptInjection(text: string): boolean {
  return INJECTION_PATTERNS.some((re) => re.test(text));
}

export function parseBudgetInr(text: string): number | null {
  const normalized = text.replace(/,/g, "");
  const kMatch = normalized.match(
    /(?:under|below|around|budget|rs\.?|₹)?\s*(\d+(?:\.\d+)?)\s*k\b/i
  );
  if (kMatch) {
    const val = Math.round(Number(kMatch[1]) * 1000);
    return Number.isFinite(val) && val > 0 ? val : null;
  }

  const numMatch = normalized.match(
    /(?:₹|rs\.?|inr|under|below|budget(?:\s+is)?)\s*(\d{2,6})\b/i
  );
  if (numMatch) {
    const val = Number(numMatch[1]);
    return Number.isFinite(val) && val > 0 ? val : null;
  }
  return null;
}

function detectRefinement(
  query: string
): ParsedShoppingIntent["refinementType"] {
  if (/\b(cheaper|lower\s*budget|less\s*expensive|budget\s*option|affordable)\b/i.test(query)) {
    return "cheaper";
  }
  if (/\b(travel|portable|compact|smaller|commute)\b/i.test(query)) {
    return "travel";
  }
  if (/\b(student|college|study|hostel)\b/i.test(query)) {
    return "student";
  }
  if (/\b(premium|higher\s*end|upgrade|pro)\b/i.test(query)) {
    return "premium";
  }
  if (/\b(alternative|alternatives|other\s*options|different)\b/i.test(query)) {
    return "alternatives";
  }
  return null;
}

export function parseShoppingIntent(
  query: string,
  historyText = ""
): ParsedShoppingIntent {
  const promptInjectionDetected = detectPromptInjection(query);
  const refinementType = detectRefinement(query);
  const isRefinement = refinementType !== null && historyText.trim().length > 0;

  const combined = isRefinement ? `${historyText} ${query}`.trim() : query.trim();

  const budgetInr = parseBudgetInr(query) ?? parseBudgetInr(historyText);
  const isComparison = /\b(compare|comparison|vs|versus|difference between|why this|not that)\b/i.test(
    query
  );
  const isGift = /\b(gift|present|birthday|anniversary|surprise)\b/i.test(
    combined
  );

  const recipient =
    RECIPIENT_KEYWORDS.find((r) =>
      new RegExp(`\\b${r}\\b`, "i").test(combined)
    ) || null;

  const outMatch = OUT_OF_CATALOGUE_PATTERNS.find((p) => p.pattern.test(query));
  const outOfCatalogueCategory = outMatch ? outMatch.label : null;

  const tokens = combined
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !STOPWORDS.has(t) && !/^\d+$/.test(t));

  const keywords = Array.from(new Set(tokens));

  const nonRecipientKeywords = keywords.filter(
    (k) => !RECIPIENT_KEYWORDS.includes(k) && k !== "gift" && k !== "birthday"
  );
  const needsClarification =
    !isComparison &&
    !isRefinement &&
    !outOfCatalogueCategory &&
    !promptInjectionDetected &&
    (isGift || /\b(buy|suggest|recommend)\b/i.test(query)) &&
    nonRecipientKeywords.length === 0 &&
    budgetInr === null;

  return {
    rawQuery: query,
    budgetInr,
    isComparison,
    isRefinement,
    refinementType,
    isGift,
    recipient,
    keywords,
    outOfCatalogueCategory,
    needsClarification,
    promptInjectionDetected,
  };
}

function assignMatchLabel(
  product: Product,
  index: number,
  intent: ParsedShoppingIntent
): string {
  if (index === 0) {
    return "Best overall match";
  }
  if (product.isBudgetFind || product.category === "budget-finds") {
    return "Best value match";
  }
  if (intent.refinementType === "travel" || product.useCases.includes("travel")) {
    return "Best for travel & portability";
  }
  if (intent.refinementType === "student" || product.useCases.includes("study")) {
    return "Best for students & study";
  }
  return "Alternative worth considering";
}

function buildMatchDetails(
  product: Product,
  intent: ParsedShoppingIntent,
  matchedTerms: string[]
): Pick<
  RetrievedMatch,
  "matchReason" | "whoShouldConsider" | "whoShouldAvoid" | "compromise"
> {
  const parts: string[] = [];

  if (matchedTerms.length > 0) {
    parts.push(`Matches your need for ${matchedTerms.slice(0, 3).join(", ")}`);
  } else if (
    intent.isGift &&
    intent.recipient &&
    product.giftFor.includes(intent.recipient)
  ) {
    parts.push(`Practical gift option suited for a ${intent.recipient}`);
  } else {
    parts.push(`Fits ${product.subcategory}`);
  }

  if (intent.budgetInr !== null) {
    if (product.price !== null) {
      parts.push(`listed at ₹${product.price.toLocaleString("en-IN")}`);
    } else if (product.isBudgetFind || product.category === "budget-finds") {
      parts.push(
        "tagged under Everyday Value Finds (check live INR price on Amazon.in)"
      );
    } else {
      parts.push("verify live INR price on Amazon.in");
    }
  }

  const useCaseLabel =
    product.useCases.slice(0, 2).join(" & ").replace(/-/g, " ") ||
    product.subcategory;

  return {
    matchReason: parts.join(" · "),
    whoShouldConsider:
      product.pros[0] || `Shoppers prioritizing ${useCaseLabel}.`,
    whoShouldAvoid:
      product.cons[0] ||
      "Shoppers needing verified live specs outside the summary.",
    compromise:
      product.cons[1] ||
      product.cons[0] ||
      "Check seller details and live price on Amazon.in before ordering.",
  };
}

function buildWhyThisNotThat(
  matches: RetrievedMatch[]
): WhyThisNotThatItem | null {
  if (matches.length < 2) return null;
  const a = matches[0].product;
  const b = matches[1].product;

  return {
    pairTitle: `Why ${a.name.split(" ").slice(0, 3).join(" ")} vs. ${b.name
      .split(" ")
      .slice(0, 3)
      .join(" ")}?`,
    productAName: a.name,
    productBName: b.name,
    productAEdge: a.pros[0] || a.features[0] || a.shortDescription,
    productBEdge: b.pros[0] || b.features[0] || b.shortDescription,
    decisionGuidance: `Pick ${a.name} if you prioritize ${
      a.subcategory.toLowerCase()
    } (${a.useCases[0]?.replace(/-/g, " ") || "primary use"}); pick ${
      b.name
    } if ${b.cons[0] ? `you want an alternative without ${a.cons[0]?.toLowerCase() || "its trade-offs"}` : `it better fits ${b.subcategory.toLowerCase()}`}.`,
  };
}

export async function retrieveCatalogueMatches(
  query: string,
  historyText = "",
  limit = 4
): Promise<RetrievalResult> {
  const products = await getAllProducts();
  const intent = parseShoppingIntent(query, historyText);

  if (
    intent.promptInjectionDetected ||
    intent.outOfCatalogueCategory ||
    intent.needsClarification
  ) {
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
      whyThisNotThat: null,
      relatedGuides,
      totalCatalogueCount: products.length,
    };
  }

  const scored: { product: Product; score: number; matchedTerms: string[] }[] =
    [];

  for (const product of products) {
    let score = 0;
    const matchedTerms: string[] = [];

    const searchableName = product.name.toLowerCase();
    const searchableDesc =
      `${product.shortDescription} ${product.fullDescription}`.toLowerCase();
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

    if (
      /\b(desk|wfh|work from home|workspace|productivity|office)\b/i.test(
        intent.isRefinement ? `${historyText} ${query}` : query
      )
    ) {
      if (
        product.category === "desk-setup" ||
        product.useCases.includes("work-from-home")
      ) {
        score += 5;
      }
    }

    if (/\b(bedroom|room|sleep|lamp|lighting)\b/i.test(query)) {
      if (product.useCases.includes("bedroom-setup")) {
        score += 5;
      }
    }
    if (/\b(college|student|study)\b/i.test(query)) {
      if (
        product.useCases.includes("study") ||
        product.useCases.includes("college")
      ) {
        score += 5;
      }
    }
    if (/\b(kitchen|coffee|tea|cook)\b/i.test(query)) {
      if (
        product.category === "home-kitchen" ||
        product.useCases.includes("kitchen")
      ) {
        score += 5;
      }
    }
    if (/\b(tech|gadget|gadgets)\b/i.test(query)) {
      if (
        product.category === "smart-home-gadgets" ||
        product.category === "tech-accessories" ||
        product.category === "desk-setup"
      ) {
        score += 3;
      }
    }

    if (intent.recipient && product.giftFor.includes(intent.recipient)) {
      score += 4;
    }

    // Refinements
    if (intent.refinementType === "cheaper") {
      if (product.isBudgetFind || product.category === "budget-finds") {
        score += 6;
      }
    } else if (intent.refinementType === "travel") {
      if (
        product.useCases.includes("travel") ||
        product.tags.includes("portable") ||
        product.tags.includes("compact")
      ) {
        score += 6;
      }
    } else if (intent.refinementType === "student") {
      if (
        product.useCases.includes("study") ||
        product.useCases.includes("college") ||
        product.giftFor.includes("student")
      ) {
        score += 6;
      }
    } else if (intent.refinementType === "premium") {
      if (product.isFeatured && !product.isBudgetFind) {
        score += 5;
      }
    } else if (intent.refinementType === "alternatives") {
      if (!product.isFeatured) {
        score += 3;
      }
    }

    if (intent.budgetInr !== null) {
      if (product.price !== null) {
        if (product.price <= intent.budgetInr) {
          score += 5;
        } else {
          score -= 10;
        }
      } else if (
        intent.budgetInr <= 1500 &&
        (product.isBudgetFind || product.category === "budget-finds")
      ) {
        score += 4;
      }
    }

    if (
      score === 0 &&
      /\b(don't know|surprise|unique|interesting|useful|discover|anything)\b/i.test(
        query
      )
    ) {
      if (product.isFeatured || product.category === "spotlight-finds") {
        score += 3;
      }
    }

    if (score > 0) {
      scored.push({
        product,
        score,
        matchedTerms: Array.from(new Set(matchedTerms)),
      });
    }
  }

  scored.sort((a, b) => b.score - a.score);

  const top = scored.slice(0, limit);
  const matches: RetrievedMatch[] = top.map((item, idx) => ({
    product: item.product,
    score: item.score,
    matchLabel: assignMatchLabel(item.product, idx, intent),
    ...buildMatchDetails(item.product, intent, item.matchedTerms),
  }));

  const whyThisNotThat =
    intent.isComparison || matches.length >= 2
      ? buildWhyThisNotThat(matches)
      : null;

  const relatedGuides = GUIDES.filter((g) =>
    matches.some((m) => m.product.category === g.category)
  ).slice(0, 2);

  return {
    intent,
    matches,
    whyThisNotThat,
    relatedGuides,
    totalCatalogueCount: products.length,
  };
}
