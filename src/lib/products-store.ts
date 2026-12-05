import { promises as fs } from "fs";
import path from "path";
import { SEED_PRODUCTS } from "@/data/seed-products";
import { Product, ProductFilterOptions, ProductInput } from "@/types/product";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "products.json");

async function ensureDataFile(): Promise<Product[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0 && "amazonProductUrl" in parsed[0]) {
      return parsed as Product[];
    }
  } catch {
    // Seed initial catalogue if file does not exist yet
  }

  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(SEED_PRODUCTS, null, 2), "utf-8");
  } catch {
    // Read-only filesystem fallback
  }
  return SEED_PRODUCTS;
}

async function writeProducts(products: Product[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(products, null, 2), "utf-8");
}

export async function getAllProducts(): Promise<Product[]> {
  const products = await ensureDataFile();
  return [...products].sort(
    (a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()
  );
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const products = await getAllProducts();
  return products.find((p) => p.slug === slug);
}

export async function getProductById(id: string): Promise<Product | undefined> {
  const products = await getAllProducts();
  return products.find((p) => p.id === id);
}

export async function filterProducts(options: ProductFilterOptions): Promise<Product[]> {
  let results = await getAllProducts();

  if (options.category && options.category !== "all") {
    results = results.filter((p) => p.category === options.category);
  }

  if (options.filter === "trending" || options.filter === "selected") {
    results = results.filter((p) => p.isTrending);
  } else if (options.filter === "featured") {
    results = results.filter((p) => p.isFeatured);
  } else if (options.filter === "viral" || options.filter === "spotlight") {
    results = results.filter((p) => p.isViral);
  } else if (options.filter === "budget") {
    results = results.filter((p) => p.isBudgetFind || p.category === "budget-finds");
  }

  if (options.query && options.query.trim().length > 0) {
    const q = options.query.trim().toLowerCase();
    results = results.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        (p.asin && p.asin.toLowerCase().includes(q)) ||
        p.category.toLowerCase().includes(q)
    );
  }

  if (options.sort === "price-asc") {
    results = [...results].sort((a, b) => {
      if (a.price !== null && b.price !== null) return a.price - b.price;
      if (a.price !== null) return -1;
      if (b.price !== null) return 1;
      return 0;
    });
  } else if (options.sort === "price-desc") {
    results = [...results].sort((a, b) => {
      if (a.price !== null && b.price !== null) return b.price - a.price;
      if (a.price !== null) return -1;
      if (b.price !== null) return 1;
      return 0;
    });
  } else {
    results = [...results].sort(
      (a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()
    );
  }

  return results;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export async function createProduct(input: ProductInput): Promise<Product> {
  const products = await getAllProducts();
  const now = new Date().toISOString();
  const baseSlug = input.slug ? slugify(input.slug) : slugify(input.name);
  const existingSlug = products.some((p) => p.slug === baseSlug);
  const uniqueSlug = existingSlug ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

  const newProduct: Product = {
    ...input,
    id: `prod-${Date.now()}`,
    slug: uniqueSlug,
    dateAdded: now,
  };

  await writeProducts([newProduct, ...products]);
  return newProduct;
}

export async function updateProduct(
  id: string,
  updates: Partial<ProductInput>
): Promise<Product | null> {
  const products = await getAllProducts();
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;

  const updated: Product = {
    ...products[index],
    ...updates,
    slug: updates.slug ? slugify(updates.slug) : products[index].slug,
  };

  products[index] = updated;
  await writeProducts(products);
  return updated;
}

export async function deleteProduct(id: string): Promise<boolean> {
  const products = await getAllProducts();
  const filtered = products.filter((p) => p.id !== id);
  if (filtered.length === products.length) return false;
  await writeProducts(filtered);
  return true;
}
