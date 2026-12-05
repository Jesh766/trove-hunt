import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { CatalogueBrowser } from "@/components/CatalogueBrowser";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getAllProducts } from "@/lib/products-store";
import { CategorySlug } from "@/types/product";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Discover Curated Products",
  description:
    "Search, filter, and explore Amazon.in gadgets, desk setup gear, home upgrades, and everyday essentials.",
};

interface DiscoverPageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    filter?: string;
    sort?: string;
  }>;
}

export default async function DiscoverPage({ searchParams }: DiscoverPageProps) {
  const params = await searchParams;
  const products = await getAllProducts();

  const initialFilter =
    params.filter === "selected" || params.filter === "trending"
      ? "selected"
      : params.filter === "featured"
        ? "featured"
        : params.filter === "spotlight" || params.filter === "viral"
          ? "spotlight"
          : params.filter === "budget"
            ? "budget"
            : "all";

  const initialSort =
    params.sort === "price-asc" || params.sort === "price-desc"
      ? params.sort
      : "newest";

  const initialCategory = (params.category as CategorySlug) || "all";

  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="max-w-2xl space-y-3 mb-10">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            Full Catalogue
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-ink tracking-tight">
            Discover Every Find
          </h1>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            Browse our complete curated index. Filter by category, subcategory,
            use case, or search for something specific.
          </p>
        </div>

        <CatalogueBrowser
          initialProducts={products}
          initialQuery={params.q || ""}
          initialCategory={initialCategory}
          initialFilter={initialFilter}
          initialSort={initialSort}
        />
      </main>

      <Footer />
    </div>
  );
}
