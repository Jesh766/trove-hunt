import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { deleteProduct, updateProduct } from "@/lib/products-store";
import { ProductInput } from "@/types/product";

interface RouteContext {
  params: Promise<{ id: string }>;
}

const ALLOWED_PATCH_KEYS: (keyof ProductInput)[] = [
  "name",
  "slug",
  "asin",
  "category",
  "subcategory",
  "useCases",
  "giftFor",
  "tags",
  "shortDescription",
  "fullDescription",
  "features",
  "pros",
  "cons",
  "amazonProductUrl",
  "affiliateUrl",
  "imageUrl",
  "price",
  "originalPrice",
  "currency",
  "availability",
  "rating",
  "reviewCount",
  "isFeatured",
  "isTrending",
  "isViral",
  "isPopularThisWeek",
  "isBudgetFind",
  "lastVerified",
  "verificationStatus",
];

export async function PATCH(request: NextRequest, context: RouteContext) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const rawBody = (await request.json()) as Record<string, unknown>;
    const sanitized: Partial<ProductInput> = {};

    for (const key of ALLOWED_PATCH_KEYS) {
      if (key in rawBody) {
        (sanitized as Record<string, unknown>)[key] = rawBody[key];
      }
    }

    const updated = await updateProduct(id, sanitized);

    if (!updated) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    return NextResponse.json({ product: updated });
  } catch {
    return NextResponse.json(
      { error: "Failed to update product." },
      { status: 400 }
    );
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const deleted = await deleteProduct(id);

  if (!deleted) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
