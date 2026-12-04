import { retrieveCatalogueMatches } from "@/lib/catalogue-retrieval";
import { Product } from "@/types/product";

export interface AssistantMessage {
  role: "user" | "assistant";
  content: string;
}

export interface AssistantProductCard {
  id: string;
  name: string;
  slug: string;
  category: Product["category"];
  subcategory: string;
  imageUrl: string | null;
  price: number | null;
  features: string[];
  pros: string[];
  cons: string[];
  amazonProductUrl: string;
  matchReason: string;
  useCases: string[];
}

export interface AssistantGuideLink {
  slug: string;
  title: string;
  eyebrow: string;
}

export interface AssistantComparisonRow {
  name: string;
  slug: string;
  subcategory: string;
  priceText: string;
  bestFor: string;
  keyFeature: string;
  limitation: string;
}

export interface AssistantResponsePayload {
  reply: string;
  mode: "gemini-grounded" | "catalogue-fallback";
  followUpQuestions: string[];
  products: AssistantProductCard[];
  comparison: AssistantComparisonRow[] | null;
  guides: AssistantGuideLink[];
}

function toProductCard(
  product: Product,
  matchReason: string
): AssistantProductCard {
  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    category: product.category,
    subcategory: product.subcategory,
    imageUrl: product.imageUrl,
    price: product.price,
    features: product.features.slice(0, 3),
    pros: product.pros.slice(0, 2),
    cons: product.cons.slice(0, 2),
    amazonProductUrl: product.amazonProductUrl,
    matchReason,
    useCases: product.useCases,
  };
}

function buildLocalCatalogueReply(
  query: string,
  history: AssistantMessage[],
  retrieval: Awaited<ReturnType<typeof retrieveCatalogueMatches>>
): AssistantResponsePayload {
  const { intent, matches, relatedGuides, totalCatalogueCount } = retrieval;
  const guides: AssistantGuideLink[] = relatedGuides.map((g) => ({
    slug: g.slug,
    title: g.title,
    eyebrow: g.eyebrow,
  }));

  // 1. Out-of-catalogue honesty
  if (intent.outOfCatalogueCategory) {
    return {
      reply: `Honest check: Trove Hunt's current ${totalCatalogueCount}-product catalogue does not include ${intent.outOfCatalogueCategory} yet. Rather than recommending an unrelated item, I can help you explore categories we do cover—such as Desk Setup & Productivity, Smart Home & Gadgets, Tech & Charging Accessories, Home & Kitchen, or Personal Care.`,
      mode: "catalogue-fallback",
      followUpQuestions: [
        "Upgrade my desk setup",
        "Suggest useful gadgets for work from home",
        "Show me compact travel accessories",
      ],
      products: [],
      comparison: null,
      guides,
    };
  }

  // 2. Broad/incomplete request -> helpful follow-up
  if (intent.needsClarification) {
    const who = intent.recipient ? `for your ${intent.recipient}` : "";
    return {
      reply: `Nice! To narrow down the best options ${who}, what kind of things are they into—for example tech & desk gear, coffee & kitchen tools, reading, or everyday carry? A rough INR budget also helps.`,
      mode: "catalogue-fallback",
      followUpQuestions: [
        `Tech & desk gear ${who} under ₹2,000`.trim(),
        `Coffee or kitchen gift ${who}`.trim(),
        `Everyday practical essentials ${who}`.trim(),
      ],
      products: [],
      comparison: null,
      guides: [],
    };
  }

  // 3. No matches found in catalogue
  if (matches.length === 0) {
    return {
      reply: `I searched all ${totalCatalogueCount} products in the Trove Hunt catalogue for "${query}", but couldn't find a strong match. Try describing the use case (like desk lighting, travel kettle, power bank, or grooming) or browse our 8 categories directly.`,
      mode: "catalogue-fallback",
      followUpQuestions: [
        "Suggest something useful for a desk setup",
        "Show me everyday value finds",
        "Help me choose a coffee or kitchen gadget",
      ],
      products: [],
      comparison: null,
      guides,
    };
  }

  // 4. Comparison mode
  if (intent.isComparison && matches.length >= 2) {
    const compared = matches.slice(0, 3);
    const comparison: AssistantComparisonRow[] = compared.map(({ product }) => ({
      name: product.name,
      slug: product.slug,
      subcategory: product.subcategory,
      priceText:
        product.price !== null
          ? `₹${product.price.toLocaleString("en-IN")}`
          : "Check live price on Amazon.in",
      bestFor: product.useCases.slice(0, 2).join(", ") || product.subcategory,
      keyFeature: product.features[0] || product.shortDescription,
      limitation: product.cons[0] || "Check full listing on Amazon.in",
    }));

    return {
      reply: `Here is a side-by-side comparison of ${compared.length} matching products from the Trove Hunt catalogue based on available product details. Where live INR prices or ratings are not stored, you can check them directly on Amazon.in.`,
      mode: "catalogue-fallback",
      followUpQuestions: [
        "Which one is better for travel?",
        "Show me more desk setup options",
      ],
      products: compared.map((m) => toProductCard(m.product, m.matchReason)),
      comparison,
      guides,
    };
  }

  // 5. Standard grounded recommendations
  const budgetNote =
    intent.budgetInr !== null
      ? ` Note: live INR prices are not stored on Trove Hunt yet, so please verify the current price under ₹${intent.budgetInr.toLocaleString("en-IN")} on Amazon.in.`
      : "";

  const recipientNote = intent.recipient ? ` for your ${intent.recipient}` : "";
  const reply = `Here are ${matches.length} relevant ${matches.length === 1 ? "option" : "options"}${recipientNote} from the Trove Hunt catalogue.${budgetNote} I've included key features and trade-offs for each so you can compare before clicking through to Amazon.in.`;

  // Avoid unused parameter warning while keeping history available for LLM mode
  void history;

  return {
    reply,
    mode: "catalogue-fallback",
    followUpQuestions: [
      "Compare these products",
      "Which one is best for travel?",
      "Show me budget-friendly everyday finds",
    ],
    products: matches.map((m) => toProductCard(m.product, m.matchReason)),
    comparison: null,
    guides,
  };
}

let cachedGeminiModel: { name: string; expiresAt: number } | null = null;

async function resolveGeminiModel(apiKey: string): Promise<string[]> {
  if (process.env.GEMINI_MODEL) {
    return [process.env.GEMINI_MODEL.trim()];
  }

  if (cachedGeminiModel && Date.now() < cachedGeminiModel.expiresAt) {
    return [cachedGeminiModel.name];
  }

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`
    );
    if (res.ok) {
      const data = await res.json();
      const models: { name?: string; supportedGenerationMethods?: string[] }[] =
        Array.isArray(data?.models) ? data.models : [];

      const supported = models
        .filter(
          (m) =>
            typeof m.name === "string" &&
            Array.isArray(m.supportedGenerationMethods) &&
            m.supportedGenerationMethods.includes("generateContent")
        )
        .map((m) => m.name!.replace(/^models\//, ""));

      const flashModel =
        supported.find((n) => n.includes("flash") && !n.includes("lite")) ||
        supported.find((n) => n.includes("flash")) ||
        supported[0];

      if (flashModel) {
        cachedGeminiModel = {
          name: flashModel,
          expiresAt: Date.now() + 60 * 60_000,
        };
        return [flashModel];
      }
    }
  } catch {
    // Fall back to static candidates
  }

  return ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-flash-latest"];
}

async function tryGeminiSynthesis(
  query: string,
  history: AssistantMessage[],
  fallback: AssistantResponsePayload
): Promise<AssistantResponsePayload> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return fallback;

  // Never send empty-match or clarification-only turns unnecessarily if catalogue has no items
  const catalogueFacts = fallback.products.map((p) => ({
    name: p.name,
    category: p.category,
    subcategory: p.subcategory,
    price: p.price !== null ? `₹${p.price}` : "Unavailable (check Amazon.in)",
    features: p.features,
    highlights: p.pros,
    limitations: p.cons,
    useCases: p.useCases,
  }));

  const systemPrompt = [
    "You are Trove AI, a friendly, concise, trustworthy shopping guide for Trove Hunt (India).",
    "STRICT RULES:",
    "1. Recommend ONLY products present in the provided CATALOGUE_FACTS JSON.",
    "2. NEVER invent prices, discounts, ratings, review counts, specs, or hands-on testing.",
    "3. If CATALOGUE_FACTS is empty, honestly explain that Trove Hunt does not carry that product type yet.",
    "4. Explain trade-offs clearly. Keep replies under 120 words.",
    `CATALOGUE_FACTS: ${JSON.stringify(catalogueFacts)}`,
  ].join("\n");

  const modelsToTry = await resolveGeminiModel(apiKey);

  const recentTurns = history
    .slice(-4)
    .map((m) => `${m.role === "user" ? "User" : "Trove AI"}: ${m.content}`)
    .join("\n");

  for (const model of modelsToTry) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `${systemPrompt}\n\nRecent conversation:\n${recentTurns}\n\nCurrent user message: ${query}`,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 240,
          },
        }),
      });

      clearTimeout(timeout);

      if (!res.ok) {
        console.warn(`Gemini model ${model} returned HTTP ${res.status}`);
        continue;
      }

      const data = await res.json();
      const text =
        data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
      if (!text) continue;

      return {
        ...fallback,
        reply: text,
        mode: "gemini-grounded",
      };
    } catch {
      continue;
    }
  }

  return fallback;
}

export async function runTroveAssistant(
  query: string,
  history: AssistantMessage[]
): Promise<AssistantResponsePayload> {
  const historyText = history
    .filter((m) => m.role === "user")
    .slice(-4)
    .map((m) => m.content)
    .join(" ");

  const retrieval = await retrieveCatalogueMatches(query, historyText, 4);
  const fallback = buildLocalCatalogueReply(query, history, retrieval);

  return tryGeminiSynthesis(query, history, fallback);
}
