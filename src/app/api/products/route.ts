import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { createProduct, getAllProducts } from "@/lib/products-store";
import {
  isSameOriginRequest,
  isValidAmazonInUrl,
  isValidCategorySlug,
  isValidImageUrl,
  isValidOptionalHttpsUrl,
  isValidVerificationStatus,
} from "@/lib/validation";
import { ProductInput } from "@/types/product";

export async function GET() {
  const products = await getAllProducts();
  return NextResponse.json({ products });
}

export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }

  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<ProductInput>;
    if (
      !body.name ||
      !isValidCategorySlug(body.category) ||
      !body.shortDescription ||
      !isValidAmazonInUrl(body.amazonProductUrl)
    ) {
      return NextResponse.json(
        {
          error:
            "Invalid or missing fields. Ensure name, valid category, shortDescription, and an amazon.in URL are provided.",
        },
        { status: 400 }
      );
    }

    if (!isValidOptionalHttpsUrl(body.affiliateUrl)) {
      return NextResponse.json(
        { error: "Affiliate URL must be a valid https:// URL." },
        { status: 400 }
      );
    }

    if (!isValidImageUrl(body.imageUrl)) {
      return NextResponse.json(
        { error: "Image URL must be a local /uploads/ path or https:// URL." },
        { status: 400 }
      );
    }

    const verificationStatus = isValidVerificationStatus(body.verificationStatus)
      ? body.verificationStatus
      : "unverified";

    const created = await createProduct({
      name: body.name.trim(),
      slug: body.slug?.trim() || "",
      asin: body.asin?.trim().toUpperCase() || null,
      category: body.category,
      subcategory: body.subcategory?.trim() || "General",
      useCases: Array.isArray(body.useCases) ? body.useCases : [],
      giftFor: Array.isArray(body.giftFor) ? body.giftFor : [],
      tags: Array.isArray(body.tags) ? body.tags : [],
      shortDescription: body.shortDescription.trim(),
      fullDescription: (body.fullDescription || body.shortDescription).trim(),
      features: Array.isArray(body.features) ? body.features : [],
      pros: Array.isArray(body.pros) ? body.pros : [],
      cons: Array.isArray(body.cons) ? body.cons : [],
      amazonProductUrl: body.amazonProductUrl!.trim(),
      affiliateUrl: body.affiliateUrl?.trim() || null,
      imageUrl: body.imageUrl?.trim() || null,
      imageSource: body.imageSource?.trim() || null,
      price:
        typeof body.price === "number" && body.price > 0 ? body.price : null,
      originalPrice:
        typeof body.originalPrice === "number" && body.originalPrice > 0
          ? body.originalPrice
          : null,
      currency: "INR",
      availability: body.availability?.trim() || null,
      rating: null,
      reviewCount: null,
      isTrending: Boolean(body.isTrending),
      isFeatured: Boolean(body.isFeatured),
      isViral: Boolean(body.isViral),
      isPopularThisWeek: Boolean(body.isPopularThisWeek),
      isBudgetFind: Boolean(body.isBudgetFind),
      lastVerified: body.lastVerified || null,
      verificationStatus,
      verificationSource: body.verificationSource?.trim() || null,
    });

    return NextResponse.json({ product: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create product." },
      { status: 400 }
    );
  }
}
