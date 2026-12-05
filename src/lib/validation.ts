import { NextRequest } from "next/server";
import { CATEGORIES } from "@/data/categories";
import { CategorySlug, VerificationStatus } from "@/types/product";

const VALID_CATEGORIES = new Set<string>(CATEGORIES.map((c) => c.slug));
const VALID_VERIFICATION = new Set<string>(["verified", "partial", "unverified"]);

export function isValidCategorySlug(value: unknown): value is CategorySlug {
  return typeof value === "string" && VALID_CATEGORIES.has(value);
}

export function isValidVerificationStatus(
  value: unknown
): value is VerificationStatus {
  return typeof value === "string" && VALID_VERIFICATION.has(value);
}

export function isValidAmazonInUrl(url: unknown): boolean {
  if (typeof url !== "string") return false;
  try {
    const parsed = new URL(url.trim());
    return (
      (parsed.protocol === "https:" || parsed.protocol === "http:") &&
      (parsed.hostname === "www.amazon.in" || parsed.hostname === "amazon.in")
    );
  } catch {
    return false;
  }
}

export function isValidOptionalHttpsUrl(url: unknown): boolean {
  if (url === null || url === undefined || url === "") return true;
  if (typeof url !== "string") return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function isValidImageUrl(url: unknown): boolean {
  if (url === null || url === undefined || url === "") return true;
  if (typeof url !== "string") return false;
  const trimmed = url.trim();
  if (trimmed.startsWith("/uploads/") || trimmed.startsWith("/images/")) {
    return !trimmed.includes("..");
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function isSameOriginRequest(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // Non-browser / curl / same-origin fetch without Origin header
  const host = request.headers.get("host");
  if (!host) return false;
  try {
    const originHost = new URL(origin).host;
    return originHost === host;
  } catch {
    return false;
  }
}

export function detectImageMagicBytes(
  buffer: Buffer
): { valid: boolean; ext: "jpg" | "png" | "webp" | null } {
  if (buffer.length < 12) return { valid: false, ext: null };

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { valid: true, ext: "jpg" };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { valid: true, ext: "png" };
  }

  // WebP: "RIFF" .... "WEBP"
  if (
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return { valid: true, ext: "webp" };
  }

  return { valid: false, ext: null };
}
