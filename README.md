# Trove — Curated Trending & Viral Product Discovery Platform

A modern, editorial-style Amazon.in affiliate product discovery platform built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Key Features

- **Editorial Brand Identity**: Configurable in `src/config/site.ts` (`trove.` wordmark, India market defaults, Amazon Associates disclosure).
- **12-Section Homepage**: Announcement bar, sticky navbar with search & mobile drawer, editorial hero, Trending Now, Viral Amazon Finds, Shop by Category (8 categories), Popular This Week, Budget Finds, Recently Added, Editorial Curation Banner, Newsletter section, and Footer.
- **Full Catalogue & Category Pages**: Client-side & URL-synced search, category filtering, trending/featured/viral/budget filters, and sorting by newest or verified INR price (`/discover`, `/category/[slug]`).
- **Product Detail Pages (`/product/[slug]`)**: Studio image, description, key features, pros & cons, last updated date, Product JSON-LD structured data, and transparent `"View on Amazon"` affiliate CTAs (`rel="noopener noreferrer sponsored"`).
- **Authenticated Admin Studio (`/admin`)**: Protected by HMAC-SHA256 signed HTTP-only cookies (`ADMIN_PASSWORD` & `ADMIN_SESSION_SECRET` read server-side only). Supports creating, editing, deleting products, toggling Trending/Featured flags, and uploading local product images (`/api/upload`).
- **Amazon Associates Compliance**: Dedicated `/affiliate-disclosure`, `/privacy-policy`, `/terms`, `/about`, and `/contact` pages, plus the required disclosure statement.
- **SEO**: Dynamic `/sitemap.xml`, `/robots.txt`, Open Graph metadata, and Schema.org JSON-LD.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables in `.env.local` (see `.env.example`):
   ```env
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ADMIN_PASSWORD=your-strong-password
   ADMIN_SESSION_SECRET=your-long-random-secret
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) for the storefront and [http://localhost:3000/admin](http://localhost:3000/admin) for the Admin Studio.

## Demo Mode & Production Database Migration

- Currently, `src/lib/products-store.ts` stores products in `data/products.json`, seeded from `src/data/seed-products.ts` (12 demo items marked `isDemo: true` with `priceVerified: false`).
- For production on Vercel (which has an ephemeral filesystem), migrate `src/lib/products-store.ts` to **Supabase** or **Neon PostgreSQL** using `supabase/schema.sql`, and store uploaded images in Supabase Storage / Cloudinary / S3.
- Connect the newsletter form in `src/components/NewsletterSection.tsx` to Resend, ConvertKit, or Mailchimp when ready.
