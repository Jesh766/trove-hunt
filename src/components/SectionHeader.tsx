import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  href,
  linkLabel = "Explore all",
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 lg:mb-10">
      <div className="space-y-2 max-w-2xl">
        <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
          {eyebrow}
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl text-ink tracking-tight leading-[1.12]">
          {title}
        </h2>
        {description && (
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {href && (
        <Link
          href={href}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent transition-colors shrink-0 group"
        >
          <span>{linkLabel}</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
