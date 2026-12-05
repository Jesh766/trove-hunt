# Trove Hunt — AI-Powered Product Discovery & Buying Guides for India

**Trove Hunt** (`https://trovehunt.vercel.app`) is a modern, editorial product-discovery platform built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, featuring **Trove AI / Trove Match** and a **Shopping Decision Guide**.

## Key Features

- **Trove AI & Trove Match (`/assistant`)**: Natural-language shopping assistant grounded strictly in the Trove Hunt catalogue, with *"Why this, not that?"* comparisons, *"Refine my match"* follow-ups, prompt-injection protection, and deterministic Catalogue Discovery fallback when `GEMINI_API_KEY` is unavailable.
- **Shopping Decision Guide (`/decision-guide`)**: 3-step skippable Gift, Desk Setup, and Travel & Carry finders connected to Trove AI.
- **30-Product Amazon.in Catalogue**: Organized across 8 structured categories with subcategories, use-case filters, tags, and category-specific `ProductVisual` placeholders (`onLoad`/`onError` fallback).
- **10 Buying & Setup Guides (`/guides`, `/guides/[slug]`)**: Original comparisons, drawbacks, and pre-purchase checklists authored by `jayshil thakkar`.
- **Authenticated Admin Studio (`/admin`)**: Protected by HMAC-SHA256 HTTP-only session cookies, verification filter tabs (`Verified`, `Partial`, `Unverified`, `Missing Image/Price`, `Invalid Link`), magic-byte JPG/PNG/WebP upload validation (SVG uploads disabled), and card preview.
- **Pre-Registration Amazon Compliance**: Transparent `/affiliate-disclosure`, `/privacy-policy`, `/terms`, `/about`, and `/contact` pages stating that Amazon Associates India participation is planned and outbound `"View on Amazon.in"` links are currently non-affiliate links.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env.local` (see `.env.example`):
   ```env
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   NEXT_PUBLIC_CONTACT_EMAIL=jayshilthakkar007@gmail.com
   ADMIN_PASSWORD=your-strong-password
   ADMIN_SESSION_SECRET=your-long-random-secret
   ```
3. Run development or tests:
   ```bash
   npm run dev
   npm run lint
   npm run build
   npm test
   ```

## Database & Storage Notes

Currently `src/lib/products-store.ts` reads/writes `data/products.json`. See `DATABASE_MIGRATION.md` and `supabase/schema.sql` for migrating to Supabase PostgreSQL + Supabase Storage before using `/admin` edits in serverless production.
