"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, USE_CASE_FILTERS } from "@/data/categories";
import { Product, CategorySlug } from "@/types/product";
import { ProductCard } from "@/components/ProductCard";

interface CatalogueBrowserProps {
  initialProducts: Product[];
  initialQuery?: string;
  initialCategory?: CategorySlug | "all";
  initialFilter?: "all" | "selected" | "featured" | "spotlight" | "budget";
  initialSort?: "newest" | "price-asc" | "price-desc";
  lockCategory?: boolean;
}

export function CatalogueBrowser({
  initialProducts,
  initialQuery = "",
  initialCategory = "all",
  initialFilter = "all",
  initialSort = "newest",
  lockCategory = false,
}: CatalogueBrowserProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<CategorySlug | "all">(initialCategory);
  const [subcategory, setSubcategory] = useState<string>("all");
  const [useCase, setUseCase] = useState<string>("all");
  const [filter, setFilter] = useState<
    "all" | "selected" | "featured" | "spotlight" | "budget"
  >(initialFilter);
  const [sort, setSort] = useState<"newest" | "price-asc" | "price-desc">(
    initialSort
  );

  const availableSubcategories = useMemo(() => {
    const base =
      category === "all"
        ? initialProducts
        : initialProducts.filter((p) => p.category === category);
    return Array.from(new Set(base.map((p) => p.subcategory).filter(Boolean))).sort();
  }, [initialProducts, category]);

  const hasVerifiedPrices = useMemo(
    () => initialProducts.some((p) => p.price !== null && p.price > 0),
    [initialProducts]
  );

  const filteredProducts = useMemo(() => {
    let list = [...initialProducts];

    if (category !== "all") {
      list = list.filter((p) => p.category === category);
    }

    if (subcategory !== "all") {
      list = list.filter((p) => p.subcategory === subcategory);
    }

    if (useCase !== "all") {
      list = list.filter(
        (p) =>
          p.useCases.includes(useCase) ||
          (useCase === "gift" && p.giftFor.length > 0)
      );
    }

    if (filter === "selected") {
      list = list.filter((p) => p.isTrending);
    } else if (filter === "featured") {
      list = list.filter((p) => p.isFeatured);
    } else if (filter === "spotlight") {
      list = list.filter((p) => p.isViral);
    } else if (filter === "budget") {
      list = list.filter((p) => p.isBudgetFind || p.category === "budget-finds");
    }

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (sort === "price-asc") {
      list.sort((a, b) => {
        if (a.price !== null && b.price !== null) return a.price - b.price;
        if (a.price !== null) return -1;
        if (b.price !== null) return 1;
        return 0;
      });
    } else if (sort === "price-desc") {
      list.sort((a, b) => {
        if (a.price !== null && b.price !== null) return b.price - a.price;
        if (a.price !== null) return -1;
        if (b.price !== null) return 1;
        return 0;
      });
    } else {
      list.sort(
        (a, b) =>
          new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()
      );
    }

    return list;
  }, [initialProducts, category, subcategory, useCase, filter, query, sort]);

  const resetAll = () => {
    setQuery("");
    if (!lockCategory) setCategory("all");
    setSubcategory("all");
    setUseCase("all");
    setFilter("all");
    setSort("newest");
  };

  const hasActiveFilters =
    query.trim() !== "" ||
    (!lockCategory && category !== "all") ||
    subcategory !== "all" ||
    useCase !== "all" ||
    filter !== "all" ||
    sort !== "newest";

  return (
    <div className="space-y-8">
      {/* Controls Bar */}
      <div className="rounded-2xl border border-hairline bg-surface p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, subcategories, or tags..."
              aria-label="Search products"
              className="w-full rounded-full border border-hairline-strong bg-canvas pl-10 pr-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
          </div>

          {/* Category Dropdown */}
          {!lockCategory && (
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value as CategorySlug | "all");
                setSubcategory("all");
              }}
              aria-label="Filter by category"
              className="rounded-full border border-hairline-strong bg-canvas px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
            >
              <option value="all">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
          )}

          {/* Subcategory Dropdown */}
          {availableSubcategories.length > 0 && (
            <select
              value={subcategory}
              onChange={(e) => setSubcategory(e.target.value)}
              aria-label="Filter by subcategory"
              className="rounded-full border border-hairline-strong bg-canvas px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
            >
              <option value="all">All Subcategories</option>
              {availableSubcategories.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          )}

          {/* Use Case Dropdown */}
          <select
            value={useCase}
            onChange={(e) => setUseCase(e.target.value)}
            aria-label="Filter by use case"
            className="rounded-full border border-hairline-strong bg-canvas px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
          >
            <option value="all">All Use Cases</option>
            {USE_CASE_FILTERS.map((uc) => (
              <option key={uc.id} value={uc.id}>
                {uc.label}
              </option>
            ))}
          </select>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-ink-muted hidden sm:block" />
            <select
              value={sort}
              onChange={(e) =>
                setSort(e.target.value as "newest" | "price-asc" | "price-desc")
              }
              aria-label="Sort products"
              className="rounded-full border border-hairline-strong bg-canvas px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
            >
              <option value="newest">Sort: Newest</option>
              <option value="price-asc" disabled={!hasVerifiedPrices}>
                Price: Low to High {!hasVerifiedPrices ? "(Check on Amazon.in)" : ""}
              </option>
              <option value="price-desc" disabled={!hasVerifiedPrices}>
                Price: High to Low {!hasVerifiedPrices ? "(Check on Amazon.in)" : ""}
              </option>
            </select>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: "All Finds" },
                { id: "featured", label: "Featured" },
                { id: "selected", label: "Selected" },
                { id: "spotlight", label: "Spotlight" },
                { id: "budget", label: "Value Picks" },
              ] as const
            ).map((pill) => {
              const active = filter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setFilter(pill.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-dark text-canvas"
                      : "bg-subtle text-ink-secondary hover:text-ink"
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs text-ink-muted">
            <span>
              Showing <strong className="text-ink">{filteredProducts.length}</strong>{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1 text-accent hover:text-accent-hover font-medium"
              >
                <X className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-hairline bg-surface p-12 text-center space-y-3">
          <p className="font-serif text-2xl text-ink">No matching finds yet</p>
          <p className="text-sm text-ink-secondary max-w-md mx-auto">
            Try clearing your search query or switching to another category filter.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center rounded-full bg-dark px-5 py-2.5 text-xs font-medium text-canvas hover:bg-accent transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
