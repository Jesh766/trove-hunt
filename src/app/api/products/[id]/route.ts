import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { deleteProduct, updateProduct } from "@/lib/products-store";
import {
  isSameOriginRequest,
  isValidAmazonInUrl,
  isValidCategorySlug,
  isValidImageUrl,
  isValidOptionalHttpsUrl,
  isValidVerificationStatus,
} from "@/lib/validation";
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
  "imageSource",
  "price",
  "originalPrice",
  "currency",
  "availability",
  "isFeatured",
  "isTrending",
  "isViral",
  "isPopularThisWeek",
  "isBudgetFind",
  "lastVerified",
  "verificationStatus",
  "verificationSource",
];

export async function PATCH(request: NextRequest, context: RouteContext) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }

  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const rawBody = (await request.json()) as Record<string, unknown>;

    if ("category" in rawBody && !isValidCategorySlug(rawBody.category)) {
      return NextResponse.json({ error: "Invalid category." }, { status: 400 });
    }
    if (
      "amazonProductUrl" in rawBody &&
      !isValidAmazonInUrl(rawBody.amazonProductUrl)
    ) {
      return NextResponse.json(
        { error: "amazonProductUrl must be a valid amazon.in URL." },
        { status: 400 }
      );
    }
    if (
      "affiliateUrl" in rawBody &&
      !isValidOptionalHttpsUrl(rawBody.affiliateUrl)
    ) {
      return NextResponse.json(
        { error: "affiliateUrl must be a valid https:// URL." },
        { status: 400 }
      );
    }
    if ("imageUrl" in rawBody && !isValidImageUrl(rawBody.imageUrl)) {
      return NextResponse.json(
        { error: "imageUrl must be a local /uploads/ path or https:// URL." },
        { status: 400 }
      );
    }
    if (
      "verificationStatus" in rawBody &&
      !isValidVerificationStatus(rawBody.verificationStatus)
    ) {
      return NextResponse.json(
        { error: "Invalid verificationStatus." },
        { status: 400 }
      );
    }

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

export async function DELETE(request: NextRequest, context: RouteContext) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }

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
