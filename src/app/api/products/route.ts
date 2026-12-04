import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { createProduct, getAllProducts } from "@/lib/products-store";
import { ProductInput } from "@/types/product";

export async function GET() {
  const products = await getAllProducts();
  return NextResponse.json({ products });
}

export async function POST(request: NextRequest) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<ProductInput>;
    if (!body.name || !body.category || !body.shortDescription || !body.amazonProductUrl) {
      return NextResponse.json(
        {
          error:
            "Missing required fields: name, category, shortDescription, amazonProductUrl.",
        },
        { status: 400 }
      );
    }

    const created = await createProduct({
      name: body.name.trim(),
      slug: body.slug?.trim() || "",
      asin: body.asin?.trim() || null,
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
      amazonProductUrl: body.amazonProductUrl.trim(),
      affiliateUrl: body.affiliateUrl?.trim() || null,
      imageUrl: body.imageUrl?.trim() || null,
      price: typeof body.price === "number" ? body.price : null,
      originalPrice: typeof body.originalPrice === "number" ? body.originalPrice : null,
      currency: "INR",
      availability: body.availability?.trim() || null,
      rating: typeof body.rating === "number" ? body.rating : null,
      reviewCount: typeof body.reviewCount === "number" ? body.reviewCount : null,
      isTrending: Boolean(body.isTrending),
      isFeatured: Boolean(body.isFeatured),
      isViral: Boolean(body.isViral),
      isPopularThisWeek: Boolean(body.isPopularThisWeek),
      isBudgetFind: Boolean(body.isBudgetFind),
      lastVerified: body.lastVerified || null,
      verificationStatus: body.verificationStatus || "unverified",
    });

    return NextResponse.json({ product: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create product." },
      { status: 400 }
    );
  }
}
