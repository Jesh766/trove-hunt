# Database & Image Storage Migration Plan (Trove Hunt)

## Current Architecture
- **Product Store:** `src/lib/products-store.ts` reads/writes `data/products.json` (seeded from `src/data/seed-products.ts`).
- **Image Uploads:** `src/app/api/upload/route.ts` writes JPG/PNG/WebP files to `public/uploads/`.
- **Production Limitation:** Vercel serverless functions run on an ephemeral, read-only filesystem. Edits via `/admin` will not persist across cold starts or deployments until migrated to PostgreSQL + object storage.

## Migration Plan (Supabase PostgreSQL + Storage)
1. **Backup:** Copy `data/products.json` to a timestamped backup (`data/products.backup.json`) before any migration.
2. **Database Schema:** Run `supabase/schema.sql` in your Supabase SQL Editor (uses `id text primary key` to preserve `prod-amz-01`..`prod-amz-30`).
3. **Seed Data:** Write a one-time import script reading `data/products.json` and upserting into `public.products` on `id`.
4. **Storage Bucket:** Create a public Supabase Storage bucket `product-images` and update `src/app/api/upload/route.ts` to upload verified JPG/PNG/WebP buffers via `SUPABASE_SERVICE_ROLE_KEY`.
5. **Swap Store Adapter:** Update `src/lib/products-store.ts` to query Supabase/Neon when `DATABASE_URL` or `NEXT_PUBLIC_SUPABASE_URL` is configured, keeping `data/products.json` as local fallback.

## Rollback Plan
- Keep `data/products.json` and `src/data/seed-products.ts` intact in Git.
- If a database migration issue occurs, unset `DATABASE_URL` / `NEXT_PUBLIC_SUPABASE_URL` and redeploy; `products-store.ts` immediately reverts to reading `data/products.json`.
