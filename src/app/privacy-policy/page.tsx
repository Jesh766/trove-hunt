import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-6">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
          Legal
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-xs text-ink-muted">Last updated: December 2026</p>

        <div className="space-y-5 text-sm sm:text-base text-ink-secondary leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-ink">
              1. Information We Collect
            </h2>
            <p>
              {siteConfig.name} is a product discovery website. You can browse
              the entire catalogue without creating an account. If you choose to
              subscribe to our newsletter or contact us, we only collect the
              email address or message details you voluntarily provide.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-ink">
              2. Affiliate Links &amp; Third-Party Sites
            </h2>
            <p>
              When you click &ldquo;View on Amazon&rdquo;, you leave{" "}
              {siteConfig.name} and visit Amazon.in. Amazon may use cookies or
              tracking technologies according to its own Privacy Notice to
              attribute qualifying affiliate referrals.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-ink">3. Contact</h2>
            <p>
              For privacy questions or data removal requests, email us at{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-accent underline underline-offset-4"
              >
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
