"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, Search, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    if (trimmed) {
      router.push(`/discover?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/discover");
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-canvas/90 backdrop-blur-md border-b border-hairline">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-baseline gap-2 group focus:outline-none"
            aria-label={`${siteConfig.name} Home`}
          >
            <span className="font-serif text-3xl tracking-tight text-ink group-hover:text-accent transition-colors">
              {siteConfig.wordmark}
            </span>
            <span className="hidden md:inline-block text-[10px] uppercase tracking-[0.2em] text-ink-muted font-medium">
              India
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {siteConfig.navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-ink-secondary hover:text-ink transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle search"
              aria-expanded={searchOpen}
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-sm text-ink-secondary hover:border-hairline-strong hover:text-ink transition-colors"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline text-xs font-medium">Search finds</span>
            </button>

            <Link
              href="/discover?filter=trending"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-dark px-4 py-1.5 text-xs font-medium text-canvas hover:bg-accent transition-colors"
            >
              <span>Trending</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center rounded-full border border-hairline p-2 text-ink hover:bg-subtle transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-hairline py-3">
            <form onSubmit={handleSearch} className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search monitor lights, milk frothers, desk setup..."
                  autoFocus
                  className="w-full rounded-full border border-hairline-strong bg-surface pl-10 pr-4 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-dark px-5 py-2 text-xs font-medium text-canvas hover:bg-accent transition-colors"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-hairline bg-canvas">
          <div className="px-4 py-4 space-y-4">
            <form onSubmit={handleSearch} className="flex items-center gap-2">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="flex-1 rounded-full border border-hairline-strong bg-surface px-4 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-dark px-4 py-2 text-xs font-medium text-canvas"
              >
                Go
              </button>
            </form>

            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {siteConfig.navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-base font-medium text-ink hover:bg-subtle transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
