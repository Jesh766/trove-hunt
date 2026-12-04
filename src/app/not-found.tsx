import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-20 text-center space-y-5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
          404
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink tracking-tight">
          This find could not be located.
        </h1>
        <p className="text-sm sm:text-base text-ink-secondary max-w-md">
          The product or page you are looking for may have moved or been removed
          from our curated index.
        </p>
        <Link
          href="/discover"
          className="inline-flex items-center gap-2 rounded-full bg-dark px-6 py-3 text-sm font-medium text-canvas hover:bg-accent transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Browse All Finds
        </Link>
      </main>

      <Footer />
    </div>
  );
}
