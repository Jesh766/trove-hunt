-- PostgreSQL / Supabase schema for Trove Amazon India Product Discovery
-- Matches src/types/product.ts

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  asin text,
  category text not null,
  short_description text not null,
  full_description text not null,
  features jsonb not null default '[]'::jsonb,
  pros jsonb not null default '[]'::jsonb,
  cons jsonb not null default '[]'::jsonb,
  amazon_product_url text not null,
  affiliate_url text,
  image_url text,
  price integer,
  original_price integer,
  currency text not null default 'INR',
  availability text,
  rating numeric(2,1),
  review_count integer,
  is_featured boolean not null default false,
  is_trending boolean not null default false,
  is_viral boolean not null default false,
  is_popular_this_week boolean not null default false,
  is_budget_find boolean not null default false,
  date_added timestamptz not null default now(),
  last_verified timestamptz,
  verification_status text not null default 'partial'
);

create index if not exists idx_products_category on public.products (category);
create index if not exists idx_products_asin on public.products (asin);
create index if not exists idx_products_trending on public.products (is_trending) where is_trending = true;
create index if not exists idx_products_date_added on public.products (date_added desc);

alter table public.products enable row level security;

create policy "Public read access"
  on public.products for select
  using (true);
