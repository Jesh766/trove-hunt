import type { Metadata } from "next";
import Link from "next/link";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name}, covering Trove AI (including Google Gemini if enabled), hosting logs, rate limiting, and cookies.`,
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

        <div className="space-y-6 text-sm sm:text-base text-ink-secondary leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-ink">1. Overview</h2>
            <p>
              {siteConfig.name} ({siteConfig.url}) is an informational product
              discovery and buying-guide website. We respect your privacy and
              keep data collection minimal. You can browse all product pages,
              categories, buying guides, the Decision Guide, and Trove AI
              without creating an account.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-ink">
              2. Information We Collect
            </h2>
            <p>
              We do not require user registration, and we do not process
              payments or collect billing, shipping, or financial information.
              If you contact us directly via email, we only receive the email
              address and message details you choose to send so we can respond
              to your inquiry.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-ink">
              3. Trove AI Shopping Assistant &amp; Google Gemini
            </h2>
            <p>
              When you use Trove AI on {siteConfig.name}, your shopping prompt
              is sent to our server to match relevant items from our product
              catalogue. Conversation history is kept only in your current
              browser session and is cleared when you refresh or start a new
              conversation. Please do not enter sensitive personal data (such as
              phone numbers, addresses, or payment details) into the assistant.
              When the optional Google Gemini integration is enabled on the
              server, your shopping prompt, recent session turns, and matched
              catalogue facts are transmitted to Google&apos;s Gemini API to
              generate the reply, subject to Google&apos;s API terms and privacy
              policies. When Google Gemini is disabled or unavailable, queries
              are processed locally against our catalogue without sending data
              to an external AI provider.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-ink">
              4. Hosting Logs, Rate Limiting &amp; Cookies
            </h2>
            <p>
              {siteConfig.name} is hosted on Vercel. Standard technical request
              metadata (such as IP address, browser user agent, timestamps, and
              requested URLs) may be processed temporarily by our hosting
              provider for security, diagnostics, and reliability. To protect
              our AI and login endpoints from abuse, client IP addresses are
              also used for short-term rate limiting—either in temporary server
              memory or, when enabled, via Upstash Redis.
            </p>
            <p>
              Public visitors do not receive advertising or cross-site tracking
              cookies from {siteConfig.name}. An HTTP-only session cookie is
              used strictly for authenticated site administration.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-ink">
              5. Outbound Links to Amazon.in &amp; Planned Affiliate Links
            </h2>
            <p>
              Clicking &ldquo;View on Amazon.in&rdquo; directs you to
              Amazon.in, which operates under its own Privacy Notice and cookie
              policies. Affiliate links (including Amazon Associates India) are
              planned for the future; if enabled, third-party retailers may use
              cookies to attribute referrals in accordance with their own
              privacy policies.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-ink">
              6. Your Choices &amp; Contact
            </h2>
            <p>
              You can control or block cookies through your browser settings at
              any time. If you have questions about this Privacy Policy or wish
              to request deletion of any correspondence you sent us, please
              contact us at{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-accent underline underline-offset-4"
              >
                {siteConfig.contact.email}
              </a>{" "}
              or visit our{" "}
              <Link
                href="/contact"
                className="text-ink underline underline-offset-4 hover:text-accent"
              >
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
