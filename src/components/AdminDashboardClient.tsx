"use client";

import { useState, FormEvent, ChangeEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Eye,
  Flame,
  LogOut,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { ProductVisual } from "@/components/ProductVisual";
import { CATEGORIES, CATEGORY_MAP } from "@/data/categories";
import { siteConfig } from "@/config/site";
import { CategorySlug, Product, VerificationStatus } from "@/types/product";

interface AdminDashboardClientProps {
  initialProducts: Product[];
}

type AdminViewFilter =
  | "all"
  | "verified"
  | "partial"
  | "unverified"
  | "missing"
  | "invalid-link";

interface FormState {
  name: string;
  slug: string;
  asin: string;
  category: CategorySlug;
  subcategory: string;
  useCasesText: string;
  giftForText: string;
  tagsText: string;
  shortDescription: string;
  fullDescription: string;
  featuresText: string;
  prosText: string;
  consText: string;
  amazonProductUrl: string;
  affiliateUrl: string;
  imageUrl: string;
  imageSource: string;
  price: string;
  originalPrice: string;
  availability: string;
  verificationStatus: VerificationStatus;
  lastVerified: string;
  isTrending: boolean;
  isFeatured: boolean;
  isViral: boolean;
  isPopularThisWeek: boolean;
  isBudgetFind: boolean;
}

const EMPTY_FORM: FormState = {
  name: "",
  slug: "",
  asin: "",
  category: "trending-gadgets",
  subcategory: "",
  useCasesText: "",
  giftForText: "",
  tagsText: "",
  shortDescription: "",
  fullDescription: "",
  featuresText: "",
  prosText: "",
  consText: "",
  amazonProductUrl: "https://www.amazon.in/dp/",
  affiliateUrl: "",
  imageUrl: "",
  imageSource: "",
  price: "",
  originalPrice: "",
  availability: "",
  verificationStatus: "unverified",
  lastVerified: "",
  isTrending: false,
  isFeatured: false,
  isViral: false,
  isPopularThisWeek: false,
  isBudgetFind: false,
};

function isValidAmazonInUrl(url: string): boolean {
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

function productToForm(p: Product): FormState {
  return {
    name: p.name,
    slug: p.slug,
    asin: p.asin || "",
    category: p.category,
    subcategory: p.subcategory || "",
    useCasesText: (p.useCases || []).join(", "),
    giftForText: (p.giftFor || []).join(", "),
    tagsText: (p.tags || []).join(", "),
    shortDescription: p.shortDescription,
    fullDescription: p.fullDescription,
    featuresText: p.features.join("\n"),
    prosText: p.pros.join("\n"),
    consText: p.cons.join("\n"),
    amazonProductUrl: p.amazonProductUrl,
    affiliateUrl: p.affiliateUrl || "",
    imageUrl: p.imageUrl || "",
    imageSource: p.imageSource || "",
    price: p.price !== null ? String(p.price) : "",
    originalPrice: p.originalPrice !== null ? String(p.originalPrice) : "",
    availability: p.availability || "",
    verificationStatus: p.verificationStatus,
    lastVerified: p.lastVerified ? p.lastVerified.slice(0, 10) : "",
    isTrending: p.isTrending,
    isFeatured: p.isFeatured,
    isViral: p.isViral,
    isPopularThisWeek: p.isPopularThisWeek,
    isBudgetFind: p.isBudgetFind,
  };
}

function splitLines(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function splitCsv(text: string): string[] {
  return text
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
}

export function AdminDashboardClient({
  initialProducts,
}: AdminDashboardClientProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [viewFilter, setViewFilter] = useState<AdminViewFilter>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const router = useRouter();

  const filtered = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.asin && p.asin.toLowerCase().includes(search.toLowerCase())) ||
      p.category.toLowerCase().includes(search.toLowerCase());

    if (!matchesSearch) return false;
    if (viewFilter === "verified") return p.verificationStatus === "verified";
    if (viewFilter === "partial") return p.verificationStatus === "partial";
    if (viewFilter === "unverified") return p.verificationStatus === "unverified";
    if (viewFilter === "missing") return !p.imageUrl || p.price === null;
    if (viewFilter === "invalid-link") return !isValidAmazonInUrl(p.amazonProductUrl);
    return true;
  });

  const openNewModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setPreviewMode(false);
    setFeedback(null);
    setModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingId(product.id);
    setForm(productToForm(product));
    setPreviewMode(false);
    setFeedback(null);
    setModalOpen(true);
  };

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setFeedback(null);

    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(data.error || "Upload failed.");
      } else {
        setForm((prev) => ({ ...prev, imageUrl: data.url }));
      }
    } catch {
      setFeedback("Image upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const buildPayload = () => {
    const parsedPrice = form.price.trim() ? Number(form.price.trim()) : null;
    const parsedOriginal = form.originalPrice.trim()
      ? Number(form.originalPrice.trim())
      : null;

    return {
      name: form.name.trim(),
      slug: form.slug.trim(),
      asin: form.asin.trim().toUpperCase() || null,
      category: form.category,
      subcategory: form.subcategory.trim() || "General",
      useCases: splitCsv(form.useCasesText),
      giftFor: splitCsv(form.giftForText),
      tags: splitCsv(form.tagsText),
      shortDescription: form.shortDescription.trim(),
      fullDescription:
        form.fullDescription.trim() || form.shortDescription.trim(),
      features: splitLines(form.featuresText),
      pros: splitLines(form.prosText),
      cons: splitLines(form.consText),
      amazonProductUrl: form.amazonProductUrl.trim(),
      affiliateUrl: form.affiliateUrl.trim() || null,
      imageUrl: form.imageUrl.trim() || null,
      imageSource: form.imageSource.trim() || null,
      price:
        parsedPrice !== null && Number.isFinite(parsedPrice)
          ? parsedPrice
          : null,
      originalPrice:
        parsedOriginal !== null && Number.isFinite(parsedOriginal)
          ? parsedOriginal
          : null,
      currency: "INR" as const,
      availability: form.availability.trim() || null,
      rating: null,
      reviewCount: null,
      verificationStatus: form.verificationStatus,
      lastVerified: form.lastVerified
        ? new Date(form.lastVerified).toISOString()
        : null,
      isTrending: form.isTrending,
      isFeatured: form.isFeatured,
      isViral: form.isViral,
      isPopularThisWeek: form.isPopularThisWeek,
      isBudgetFind: form.isBudgetFind,
    };
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!isValidAmazonInUrl(form.amazonProductUrl)) {
      setFeedback(
        "Please enter a valid https://www.amazon.in/... product URL before saving."
      );
      return;
    }

    setSaving(true);
    const payload = buildPayload();

    try {
      const url = editingId ? `/api/products/${editingId}` : "/api/products";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setFeedback(data.error || "Could not save product.");
        setSaving(false);
        return;
      }

      if (editingId) {
        setProducts((prev) =>
          prev.map((p) => (p.id === editingId ? data.product : p))
        );
      } else {
        setProducts((prev) => [data.product, ...prev]);
      }

      setModalOpen(false);
      router.refresh();
    } catch {
      setFeedback("Network error while saving.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleFlag = async (
    product: Product,
    field: "isTrending" | "isFeatured"
  ) => {
    const nextVal = !product[field];
    setProducts((prev) =>
      prev.map((p) => (p.id === product.id ? { ...p, [field]: nextVal } : p))
    );

    await fetch(`/api/products/${product.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: nextVal }),
    });
    router.refresh();
  };

  const handleVerifyToday = async (product: Product) => {
    const now = new Date().toISOString();
    setProducts((prev) =>
      prev.map((p) =>
        p.id === product.id
          ? { ...p, verificationStatus: "verified", lastVerified: now }
          : p
      )
    );

    await fetch(`/api/products/${product.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        verificationStatus: "verified",
        lastVerified: now,
      }),
    });
    router.refresh();
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this product permanently?")) return;

    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      router.refresh();
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const previewProduct: Product = {
    ...buildPayload(),
    id: editingId || "preview",
    slug: form.slug || "preview-product",
    dateAdded: new Date().toISOString(),
  };

  return (
    <div className="min-h-screen bg-canvas">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-surface border-b border-hairline">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="font-serif text-2xl text-ink">
              {siteConfig.wordmark}
            </Link>
            <span className="rounded-full bg-subtle px-3 py-1 text-xs font-medium text-ink-secondary">
              Admin Studio
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-ink"
            >
              View Storefront
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={openNewModal}
              className="inline-flex items-center gap-1.5 rounded-full bg-dark px-4 py-2 text-xs font-medium text-canvas hover:bg-accent transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Product
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-3.5 py-2 text-xs font-medium text-ink-secondary hover:text-ink transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        {/* Affiliate & Storage Notice */}
        <div className="rounded-2xl border border-hairline bg-surface p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="text-ink-secondary">
            <strong className="text-ink">Amazon Associates Tracking ID:</strong>{" "}
            {siteConfig.affiliate.isTrackingConfigured ? (
              <span className="text-sage font-medium">
                Active ({siteConfig.affiliate.trackingId})
              </span>
            ) : (
              <span className="text-accent font-medium">
                Not configured — storefront uses standard non-affiliate Amazon.in links.
              </span>
            )}
          </div>
          <span className="text-ink-muted">
            Storage: Local JSON (<code>data/products.json</code>)
          </span>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="rounded-2xl border border-hairline bg-surface p-5">
            <p className="text-xs text-ink-muted">Total Products</p>
            <p className="font-serif text-3xl text-ink mt-1">{products.length}</p>
          </div>
          <div className="rounded-2xl border border-hairline bg-surface p-5">
            <p className="text-xs text-ink-muted">Verified</p>
            <p className="font-serif text-3xl text-sage mt-1">
              {products.filter((p) => p.verificationStatus === "verified").length}
            </p>
          </div>
          <div className="rounded-2xl border border-hairline bg-surface p-5">
            <p className="text-xs text-ink-muted">Partial</p>
            <p className="font-serif text-3xl text-ink mt-1">
              {products.filter((p) => p.verificationStatus === "partial").length}
            </p>
          </div>
          <div className="rounded-2xl border border-hairline bg-surface p-5">
            <p className="text-xs text-ink-muted">Unverified</p>
            <p className="font-serif text-3xl text-accent mt-1">
              {products.filter((p) => p.verificationStatus === "unverified").length}
            </p>
          </div>
          <div className="rounded-2xl border border-hairline bg-surface p-5">
            <p className="text-xs text-ink-muted">Missing Image/Price</p>
            <p className="font-serif text-3xl text-ink mt-1">
              {products.filter((p) => !p.imageUrl || p.price === null).length}
            </p>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: "All" },
                { id: "verified", label: "Verified" },
                { id: "partial", label: "Partial" },
                { id: "unverified", label: "Unverified" },
                { id: "missing", label: "Missing Image/Price" },
                { id: "invalid-link", label: "Invalid Link" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setViewFilter(tab.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  viewFilter === tab.id
                    ? "bg-dark text-canvas"
                    : "bg-surface border border-hairline text-ink-secondary hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:max-w-xs">
            <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter name, ASIN, category..."
              className="w-full rounded-full border border-hairline-strong bg-surface pl-10 pr-4 py-2 text-sm text-ink focus:border-ink focus:outline-none"
            />
          </div>
        </div>

        {/* Table */}
        <div className="rounded-2xl border border-hairline bg-surface overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-hairline bg-subtle/60 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  <th className="py-3.5 px-5">Product / ASIN</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Verification &amp; Warnings</th>
                  <th className="py-3.5 px-4">Flags</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline text-sm">
                {filtered.map((product) => {
                  const missingImage = !product.imageUrl;
                  const missingPrice = product.price === null;
                  const badLink = !isValidAmazonInUrl(product.amazonProductUrl);
                  return (
                    <tr key={product.id} className="hover:bg-subtle/30">
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3.5">
                          <div className="relative h-12 w-16 rounded-lg overflow-hidden bg-subtle border border-hairline shrink-0">
                            <ProductVisual
                              src={product.imageUrl}
                              alt={product.name}
                              category={product.category}
                              variant="hero"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-ink truncate max-w-[260px]">
                              {product.name}
                            </p>
                            <p className="text-xs font-mono text-ink-muted">
                              {product.asin || "No ASIN"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-xs text-ink-secondary whitespace-nowrap">
                        <div>{CATEGORY_MAP[product.category]?.name ?? product.category}</div>
                        <div className="text-[11px] text-ink-muted">{product.subcategory}</div>
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2">
                            <span
                              className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium capitalize ${
                                product.verificationStatus === "verified"
                                  ? "bg-sage/10 text-sage"
                                  : "bg-subtle text-ink-secondary"
                              }`}
                            >
                              {product.verificationStatus}
                            </span>
                            {product.verificationStatus !== "verified" && (
                              <button
                                type="button"
                                onClick={() => handleVerifyToday(product)}
                                title="Mark as verified today"
                                className="text-[11px] font-medium text-accent hover:underline inline-flex items-center gap-1"
                              >
                                <CheckCircle2 className="w-3 h-3" />
                                Verify
                              </button>
                            )}
                          </div>
                          {(missingImage || missingPrice || badLink) && (
                            <div className="flex items-center gap-1 text-[10px] text-ink-muted">
                              <AlertTriangle className="w-3 h-3 text-accent" />
                              <span>
                                {[
                                  missingImage ? "No image" : "",
                                  missingPrice ? "No price" : "",
                                  badLink ? "Invalid URL" : "",
                                ]
                                  .filter(Boolean)
                                  .join(" · ")}
                              </span>
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleToggleFlag(product, "isTrending")}
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium border transition-colors ${
                              product.isTrending
                                ? "bg-dark text-canvas border-dark"
                                : "bg-surface text-ink-muted border-hairline hover:border-ink"
                            }`}
                          >
                            <Flame className="w-3 h-3" />
                            Pick
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleFlag(product, "isFeatured")}
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium border transition-colors ${
                              product.isFeatured
                                ? "bg-accent text-white border-accent"
                                : "bg-surface text-ink-muted border-hairline hover:border-ink"
                            }`}
                          >
                            <Sparkles className="w-3 h-3" />
                            Featured
                          </button>
                        </div>
                      </td>
                      <td className="py-4 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openEditModal(product)}
                            aria-label={`Edit ${product.name}`}
                            className="rounded-lg border border-hairline p-2 text-ink-secondary hover:text-ink hover:border-ink transition-colors"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(product.id)}
                            aria-label={`Delete ${product.name}`}
                            className="rounded-lg border border-hairline p-2 text-ink-secondary hover:text-accent hover:border-accent transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-dark/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="bg-surface rounded-3xl border border-hairline w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 my-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-serif text-2xl text-ink">
                {editingId ? "Edit Product" : "Add New Product"}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewMode((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-3.5 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink"
                >
                  <Eye className="w-3.5 h-3.5" />
                  {previewMode ? "Edit Form" : "Preview Card"}
                </button>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close modal"
                  className="rounded-full p-2 text-ink-muted hover:text-ink hover:bg-subtle"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {previewMode ? (
              <div className="max-w-xs mx-auto py-4">
                <ProductCard product={previewProduct} />
              </div>
            ) : (
              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-ink-muted mb-1">
                      Product Name *
                    </label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">
                      ASIN
                    </label>
                    <input
                      value={form.asin}
                      onChange={(e) => setForm({ ...form, asin: e.target.value })}
                      placeholder="B076VNFZJG"
                      className="w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">
                      Primary Category *
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          category: e.target.value as CategorySlug,
                        })
                      }
                      className="w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">
                      Subcategory
                    </label>
                    <input
                      value={form.subcategory}
                      onChange={(e) =>
                        setForm({ ...form, subcategory: e.target.value })
                      }
                      placeholder="e.g. Monitor Lighting"
                      className="w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">
                      Verification Status
                    </label>
                    <select
                      value={form.verificationStatus}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          verificationStatus: e.target.value as VerificationStatus,
                        })
                      }
                      className="w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm"
                    >
                      <option value="verified">Verified</option>
                      <option value="partial">Partial</option>
                      <option value="unverified">Unverified</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">
                      Use Cases (comma-separated)
                    </label>
                    <input
                      value={form.useCasesText}
                      onChange={(e) =>
                        setForm({ ...form, useCasesText: e.target.value })
                      }
                      placeholder="work-from-home, study"
                      className="w-full rounded-xl border border-hairline-strong bg-canvas px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">
                      Gift For (comma-separated)
                    </label>
                    <input
                      value={form.giftForText}
                      onChange={(e) =>
                        setForm({ ...form, giftForText: e.target.value })
                      }
                      placeholder="brother, student"
                      className="w-full rounded-xl border border-hairline-strong bg-canvas px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">
                      Tags (comma-separated)
                    </label>
                    <input
                      value={form.tagsText}
                      onChange={(e) =>
                        setForm({ ...form, tagsText: e.target.value })
                      }
                      placeholder="wireless, usb-c"
                      className="w-full rounded-xl border border-hairline-strong bg-canvas px-3 py-2 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1">
                    Amazon.in Product URL *
                  </label>
                  <input
                    required
                    type="url"
                    value={form.amazonProductUrl}
                    onChange={(e) =>
                      setForm({ ...form, amazonProductUrl: e.target.value })
                    }
                    placeholder="https://www.amazon.in/dp/B076VNFZJG"
                    className="w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1">
                    Configured Affiliate URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={form.affiliateUrl}
                    onChange={(e) =>
                      setForm({ ...form, affiliateUrl: e.target.value })
                    }
                    placeholder="https://amzn.to/... or https://www.amazon.in/dp/...?tag=..."
                    className="w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">
                      Permitted Image URL (leave blank for category placeholder)
                    </label>
                    <input
                      value={form.imageUrl}
                      onChange={(e) =>
                        setForm({ ...form, imageUrl: e.target.value })
                      }
                      placeholder="/uploads/..."
                      className="w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">
                      Image Source / Permission Note
                    </label>
                    <input
                      value={form.imageSource}
                      onChange={(e) =>
                        setForm({ ...form, imageSource: e.target.value })
                      }
                      placeholder="e.g. Own photo / SiteStripe / Brand press kit"
                      className="w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm mb-2"
                    />
                    <label className="inline-flex items-center justify-center gap-2 w-full rounded-xl border border-dashed border-hairline-strong bg-subtle px-4 py-2.5 text-xs font-medium text-ink cursor-pointer hover:border-ink">
                      <Upload className="w-3.5 h-3.5" />
                      <span>
                        {uploading ? "Uploading..." : "Upload Permitted Image"}
                      </span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/svg+xml"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1">
                    Short Description *
                  </label>
                  <input
                    required
                    value={form.shortDescription}
                    onChange={(e) =>
                      setForm({ ...form, shortDescription: e.target.value })
                    }
                    className="w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1">
                    Full Description
                  </label>
                  <textarea
                    rows={3}
                    value={form.fullDescription}
                    onChange={(e) =>
                      setForm({ ...form, fullDescription: e.target.value })
                    }
                    className="w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">
                      Features (one per line)
                    </label>
                    <textarea
                      rows={4}
                      value={form.featuresText}
                      onChange={(e) =>
                        setForm({ ...form, featuresText: e.target.value })
                      }
                      className="w-full rounded-xl border border-hairline-strong bg-canvas px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">
                      Highlights (one per line)
                    </label>
                    <textarea
                      rows={4}
                      value={form.prosText}
                      onChange={(e) =>
                        setForm({ ...form, prosText: e.target.value })
                      }
                      className="w-full rounded-xl border border-hairline-strong bg-canvas px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">
                      Limitations (one per line)
                    </label>
                    <textarea
                      rows={4}
                      value={form.consText}
                      onChange={(e) =>
                        setForm({ ...form, consText: e.target.value })
                      }
                      className="w-full rounded-xl border border-hairline-strong bg-canvas px-3 py-2 text-xs"
                    />
                  </div>
                </div>

                {/* Verified Price & Verification Date */}
                <div className="rounded-xl border border-hairline bg-subtle/50 p-4 grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-ink-muted mb-1">
                      Verified Price (₹)
                    </label>
                    <input
                      type="number"
                      placeholder="Optional"
                      value={form.price}
                      onChange={(e) =>
                        setForm({ ...form, price: e.target.value })
                      }
                      className="w-full rounded-xl border border-hairline-strong bg-surface px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-ink-muted mb-1">
                      Original MRP (₹)
                    </label>
                    <input
                      type="number"
                      placeholder="Optional"
                      value={form.originalPrice}
                      onChange={(e) =>
                        setForm({ ...form, originalPrice: e.target.value })
                      }
                      className="w-full rounded-xl border border-hairline-strong bg-surface px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-ink-muted mb-1">
                      Availability
                    </label>
                    <input
                      placeholder="e.g. In Stock"
                      value={form.availability}
                      onChange={(e) =>
                        setForm({ ...form, availability: e.target.value })
                      }
                      className="w-full rounded-xl border border-hairline-strong bg-surface px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-ink-muted mb-1">
                      Last Verified
                    </label>
                    <input
                      type="date"
                      value={form.lastVerified}
                      onChange={(e) =>
                        setForm({ ...form, lastVerified: e.target.value })
                      }
                      className="w-full rounded-xl border border-hairline-strong bg-surface px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                {/* Flags */}
                <div className="flex flex-wrap gap-4 text-xs font-medium text-ink">
                  {(
                    [
                      ["isTrending", "Editor's Pick"],
                      ["isFeatured", "Featured"],
                      ["isViral", "Spotlight"],
                      ["isPopularThisWeek", "Everyday Pick"],
                      ["isBudgetFind", "Value Find"],
                    ] as const
                  ).map(([key, label]) => (
                    <label key={key} className="inline-flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={form[key]}
                        onChange={(e) =>
                          setForm({ ...form, [key]: e.target.checked })
                        }
                      />
                      {label}
                    </label>
                  ))}
                </div>

                {feedback && (
                  <p className="text-xs font-medium text-accent">{feedback}</p>
                )}

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="rounded-full border border-hairline px-5 py-2.5 text-xs font-medium text-ink"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-full bg-dark px-6 py-2.5 text-xs font-medium text-canvas hover:bg-accent transition-colors disabled:opacity-60"
                  >
                    {saving
                      ? "Saving..."
                      : editingId
                        ? "Save Changes"
                        : "Create Product"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
