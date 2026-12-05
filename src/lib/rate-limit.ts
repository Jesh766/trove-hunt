import { NextRequest } from "next/server";

interface RateLimitOptions {
  namespace: string;
  windowMs: number;
  maxRequests: number;
}

const memoryStore = new Map<string, number[]>();

export function getTrustedClientIp(request: NextRequest): string {
  const vercelIp = request.headers.get("x-vercel-forwarded-for");
  if (vercelIp) {
    return vercelIp.split(",")[0].trim().slice(0, 64);
  }
  const realIp = request.headers.get("x-real-ip");
  if (realIp) {
    return realIp.trim().slice(0, 64);
  }
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim().slice(0, 64);
  }
  return "local-client";
}

/**
 * Serverless-compatible rate limiter.
 * Uses Upstash Redis REST API when UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN
 * are configured; falls back to in-memory sliding window otherwise.
 */
export async function checkRateLimit(
  request: NextRequest,
  options: RateLimitOptions
): Promise<{ allowed: boolean; backend: "upstash" | "memory" }> {
  const ip = getTrustedClientIp(request);
  const key = `rl:${options.namespace}:${ip}`;

  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (upstashUrl && upstashToken) {
    try {
      const ttlSeconds = Math.max(1, Math.ceil(options.windowMs / 1000));
      const res = await fetch(`${upstashUrl}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${upstashToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", key],
          ["EXPIRE", key, ttlSeconds, "NX"],
        ]),
      });

      if (res.ok) {
        const results = await res.json();
        const count = Number(results?.[0]?.result ?? 0);
        return {
          allowed: count <= options.maxRequests,
          backend: "upstash",
        };
      }
    } catch {
      // Fall back to memory limiter if Redis is temporarily unreachable
    }
  }

  const now = Date.now();
  const timestamps = (memoryStore.get(key) ?? []).filter(
    (t) => now - t < options.windowMs
  );
  if (timestamps.length >= options.maxRequests) {
    memoryStore.set(key, timestamps);
    return { allowed: false, backend: "memory" };
  }
  timestamps.push(now);
  memoryStore.set(key, timestamps);
  return { allowed: true, backend: "memory" };
}
