import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { CatalogueBrowser } from "@/components/CatalogueBrowser";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { CATEGORIES, getCategoryBySlug } from "@/data/categories";
import { siteConfig } from "@/config/site";
import { getAllProducts } from "@/lib/products-store";

export const dynamic = "force-dynamic";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    return { title: "Category Not Found" };
  }
  return {
    title: `${category.name} — Curated Amazon Finds`,
    description: category.description,
    alternates: { canonical: `${siteConfig.url}/category/${category.slug}` },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    notFound();
  }

  const allProducts = await getAllProducts();
  const categoryProducts = allProducts.filter((p) => p.category === category.slug);

  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <Link
          href="/discover"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-ink transition-colors mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to all discoveries
        </Link>

        <div className="max-w-2xl space-y-3 mb-8">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            {category.eyebrow}
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-ink tracking-tight">
            {category.name}
          </h1>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            {category.description}
          </p>
          {category.subcategories.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {category.subcategories.map((sub) => (
                <span
                  key={sub}
                  className="rounded-full bg-subtle border border-hairline px-3 py-1 text-[11px] font-medium text-ink-secondary"
                >
                  {sub}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Category Quick Switcher */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors ${
                cat.slug === category.slug
                  ? "bg-dark text-canvas border-dark"
                  : "bg-surface text-ink-secondary border-hairline hover:border-ink hover:text-ink"
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>

        <CatalogueBrowser
          initialProducts={categoryProducts}
          initialCategory={category.slug}
          lockCategory
        />
      </main>

      <Footer />
    </div>
  );
}
