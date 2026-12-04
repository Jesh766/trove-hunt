import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock, User } from "lucide-react";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { GUIDES } from "@/data/guides";
import { CATEGORY_MAP } from "@/data/categories";

export const metadata: Metadata = {
  title: "Buying Guides & Desk Setup Articles",
  description:
    "Practical buying guides, product comparisons, and pre-purchase checklists for shoppers in India.",
};

function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(isoDate));
}

export default function GuidesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="max-w-2xl space-y-3 mb-12">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            <BookOpen className="w-3.5 h-3.5" />
            Editorial Guides
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-ink tracking-tight">
            Buying &amp; Setup Guides
          </h1>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            Clear comparisons, who each option suits, key drawbacks, and
            pre-purchase checklists to help you choose useful gear for your
            desk, kitchen, and daily carry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GUIDES.map((guide) => {
            const cat = CATEGORY_MAP[guide.category];
            return (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="group rounded-2xl border border-hairline bg-surface p-6 flex flex-col justify-between hover:border-ink hover:shadow-[0_12px_32px_-12px_rgba(20,20,19,0.08)] transition-all duration-300"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold uppercase tracking-[0.14em] text-accent">
                      {guide.eyebrow}
                    </span>
                    <span className="inline-flex items-center gap-1 text-ink-muted">
                      <Clock className="w-3 h-3" />
                      {guide.readingTime}
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl text-ink leading-snug group-hover:text-accent transition-colors">
                    {guide.title}
                  </h2>

                  <p className="text-sm text-ink-secondary leading-relaxed line-clamp-3">
                    {guide.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-hairline space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-ink-muted">
                    <span className="inline-flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {guide.author}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {formatDate(guide.publishedDate)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-medium text-ink-muted group-hover:text-ink transition-colors">
                    <span>{cat?.name ?? guide.category}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-ink group-hover:text-accent">
                      Read guide
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
