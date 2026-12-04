import Link from "next/link";
import { Sparkles } from "lucide-react";

export function FloatingAssistantButton() {
  return (
    <Link
      href="/assistant"
      aria-label="Ask Trove AI Shopping Assistant"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-dark text-canvas px-4 py-3 text-xs font-semibold shadow-lg border border-white/15 hover:bg-accent transition-colors"
    >
      <Sparkles className="w-4 h-4 text-amber-300" />
      <span>Ask Trove AI</span>
    </Link>
  );
}
