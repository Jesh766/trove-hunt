"use client";

import { useState } from "react";
import Image from "next/image";
import {
  BatteryCharging,
  Coffee,
  Compass,
  Cpu,
  Flame,
  Monitor,
  Sparkles,
  Tag,
} from "lucide-react";
import { CATEGORY_MAP } from "@/data/categories";
import { CategorySlug } from "@/types/product";

interface ProductVisualProps {
  src?: string | null;
  alt: string;
  category: CategorySlug;
  priority?: boolean;
  sizes?: string;
  variant?: "card" | "detail" | "hero";
  className?: string;
}

const CATEGORY_THEMES: Record<
  CategorySlug,
  {
    gradient: string;
    accentColor: string;
    ringColor: string;
    Icon: typeof Monitor;
  }
> = {
  "desk-setup": {
    gradient: "from-[#F3F1EC] via-[#ECE8DF] to-[#E3DDD2]",
    accentColor: "text-[#3D3B36]",
    ringColor: "stroke-[#C9C1B2]",
    Icon: Monitor,
  },
  "smart-home-gadgets": {
    gradient: "from-[#F4F0EA] via-[#EFE6DC] to-[#E6D7C8]",
    accentColor: "text-[#B85028]",
    ringColor: "stroke-[#D8B8A6]",
    Icon: Cpu,
  },
  "tech-accessories": {
    gradient: "from-[#EFF1F0] via-[#E5E8E7] to-[#D9DFDD]",
    accentColor: "text-[#2E3A38]",
    ringColor: "stroke-[#B6C2BF]",
    Icon: BatteryCharging,
  },
  "home-kitchen": {
    gradient: "from-[#F5F1EB] via-[#EFE8DC] to-[#E4DAC9]",
    accentColor: "text-[#6E4F33]",
    ringColor: "stroke-[#D0C0A8]",
    Icon: Coffee,
  },
  "lifestyle-finds": {
    gradient: "from-[#EFF2EE] via-[#E4EAE3] to-[#D7E0D6]",
    accentColor: "text-[#245C43]",
    ringColor: "stroke-[#B5C9BD]",
    Icon: Compass,
  },
  "personal-care": {
    gradient: "from-[#F4F0F0] via-[#ECE5E4] to-[#E2D8D6]",
    accentColor: "text-[#5E4644]",
    ringColor: "stroke-[#CFC0BE]",
    Icon: Sparkles,
  },
  "budget-finds": {
    gradient: "from-[#F3F2EC] via-[#EAE7DC] to-[#DFDBC9]",
    accentColor: "text-[#4D4A38]",
    ringColor: "stroke-[#C7C2AC]",
    Icon: Tag,
  },
  "spotlight-finds": {
    gradient: "from-[#F6EFEA] via-[#F0E2D8] to-[#E7D1C2]",
    accentColor: "text-[#B85028]",
    ringColor: "stroke-[#DBB6A0]",
    Icon: Flame,
  },
};

export function ProductVisual({
  src,
  alt,
  category,
  priority = false,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw",
  variant = "card",
  className = "",
}: ProductVisualProps) {
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const showRealImage = Boolean(src && src.trim().length > 0 && !hasError);
  const theme = CATEGORY_THEMES[category] ?? CATEGORY_THEMES["smart-home-gadgets"];
  const categoryInfo = CATEGORY_MAP[category];
  const Icon = theme.Icon;

  if (showRealImage && src) {
    return (
      <div className="relative h-full w-full bg-subtle overflow-hidden">
        {!loaded && (
          <div
            aria-hidden="true"
            className={`absolute inset-0 bg-gradient-to-br ${theme.gradient} animate-pulse`}
          />
        )}
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          onLoad={() => setLoaded(true)}
          onError={() => setHasError(true)}
          className={`object-cover transition-opacity duration-300 ${
            loaded ? "opacity-100" : "opacity-0"
          } ${className}`}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${alt} — ${categoryInfo?.name ?? category} preview placeholder`}
      className={`relative h-full w-full bg-gradient-to-br ${theme.gradient} overflow-hidden select-none flex items-center justify-center ${className}`}
    >
      {/* Abstract Editorial Geometric Pattern */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 300"
        fill="none"
        className="absolute inset-0 h-full w-full opacity-55"
      >
        <circle
          cx="200"
          cy="150"
          r="98"
          className={theme.ringColor}
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle
          cx="200"
          cy="150"
          r="64"
          className={theme.ringColor}
          strokeWidth="1"
        />
        <line
          x1="40"
          y1="150"
          x2="360"
          y2="150"
          className={theme.ringColor}
          strokeWidth="0.75"
          opacity="0.55"
        />
        <line
          x1="200"
          y1="24"
          x2="200"
          y2="276"
          className={theme.ringColor}
          strokeWidth="0.75"
          opacity="0.55"
        />
      </svg>

      {/* Center Editorial Emblem */}
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <div
          className={`flex items-center justify-center rounded-full bg-surface/90 backdrop-blur-sm border border-hairline shadow-sm ${
            variant === "detail" ? "h-16 w-16" : "h-12 w-12"
          } ${theme.accentColor}`}
        >
          <Icon className={variant === "detail" ? "w-6 h-6" : "w-5 h-5"} />
        </div>

        <span
          className={`mt-3 font-semibold uppercase tracking-[0.18em] ${theme.accentColor} ${
            variant === "detail" ? "text-[11px]" : "text-[10px]"
          }`}
        >
          {categoryInfo?.name ?? category}
        </span>

        {variant !== "hero" && (
          <span className="mt-1 text-[11px] text-ink-muted">
            Category illustration
          </span>
        )}
      </div>
    </div>
  );
}
