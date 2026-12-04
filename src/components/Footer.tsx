import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-canvas mt-auto border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-serif text-4xl tracking-tight text-canvas">
                {siteConfig.wordmark}
              </span>
            </Link>
            <p className="text-sm text-canvas/75 max-w-sm leading-relaxed">
              {siteConfig.description}
            </p>
            <div className="pt-2">
              <p className="text-xs text-canvas/60 border border-white/15 rounded-lg px-3.5 py-2.5 inline-block leading-relaxed">
                {siteConfig.affiliate.disclosureShort}
              </p>
            </div>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-canvas/50">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {siteConfig.footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-canvas/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-canvas/50">
              Platform
            </h3>
            <ul className="space-y-2.5">
              {siteConfig.footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-canvas/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-canvas/50">
              Compliance
            </h3>
            <ul className="space-y-2.5">
              {siteConfig.footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-canvas/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-canvas/55">
          <p>
            © {currentYear} {siteConfig.name}. Curated in {siteConfig.contact.location}.
          </p>
          <p>
            Product prices and availability on Amazon.in are subject to change.
          </p>
        </div>
      </div>
    </footer>
  );
}
