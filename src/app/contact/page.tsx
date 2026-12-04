import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with the ${siteConfig.name} editorial team.`,
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-8">
        <div className="space-y-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            Get in Touch
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-ink tracking-tight">
            Contact {siteConfig.name}
          </h1>
          <p className="text-base text-ink-secondary leading-relaxed">
            Have a clever product suggestion, spotted a broken link, or want to
            reach our editorial team? Drop us a note.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-hairline bg-surface p-6 space-y-2">
            <Mail className="w-5 h-5 text-accent" />
            <h2 className="text-sm font-semibold text-ink">Editorial &amp; Partnerships</h2>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="text-sm text-ink-secondary hover:text-ink underline underline-offset-4 block"
            >
              {siteConfig.contact.email}
            </a>
          </div>

          <div className="rounded-2xl border border-hairline bg-surface p-6 space-y-2">
            <MapPin className="w-5 h-5 text-accent" />
            <h2 className="text-sm font-semibold text-ink">Based In</h2>
            <p className="text-sm text-ink-secondary">
              {siteConfig.contact.location}
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
