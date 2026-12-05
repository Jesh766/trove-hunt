"use client";

import { useState, FormEvent, useRef, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  RotateCcw,
  Scale,
  Send,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { ProductVisual } from "@/components/ProductVisual";
import { formatInr } from "@/components/ProductCard";
import { CATEGORY_MAP } from "@/data/categories";
import {
  AssistantMessage,
  AssistantResponsePayload,
} from "@/lib/ai-assistant";

interface ConversationTurn {
  id: string;
  role: "user" | "assistant";
  content: string;
  payload?: AssistantResponsePayload;
}

const STARTER_PROMPTS = [
  "Find a phone under ₹50,000.",
  "Help me find a gift.",
  "Upgrade my desk setup.",
  "Discover useful gadgets under ₹1,000.",
  "Compare two products.",
  "Find something for a college student.",
];

const WELCOME_TURN: ConversationTurn = {
  id: "welcome",
  role: "assistant",
  content:
    "Tell me what you're looking for. I'll help you discover products that fit your needs and budget—with honest trade-offs and zero invented specs.",
};

interface TroveAssistantClientProps {
  initialQuery?: string;
}

export function TroveAssistantClient({
  initialQuery = "",
}: TroveAssistantClientProps) {
  const [turns, setTurns] = useState<ConversationTurn[]>([WELCOME_TURN]);
  const [input, setInput] = useState(initialQuery);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeMode, setActiveMode] = useState<
    "gemini-grounded" | "catalogue-fallback"
  >("catalogue-fallback");
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const didAutoRunRef = useRef(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [turns, loading]);

  const submitMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    setError(null);
    const userTurn: ConversationTurn = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const nextTurns = [...turns, userTurn];
    setTurns(nextTurns);
    setInput("");
    setLoading(true);

    const history: AssistantMessage[] = nextTurns
      .filter((t) => t.id !== "welcome")
      .map((t) => ({ role: t.role, content: t.content }));

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, history }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not get a response right now.");
        setLoading(false);
        return;
      }

      const payload = data as AssistantResponsePayload;
      setActiveMode(payload.mode);
      setTurns((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: payload.reply,
          payload,
        },
      ]);
    } catch {
      setError("Network error while contacting Trove AI. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialQuery.trim() && !didAutoRunRef.current) {
      didAutoRunRef.current = true;
      void submitMessage(initialQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuery]);

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    void submitMessage(input);
  };

  const handleReset = () => {
    setTurns([WELCOME_TURN]);
    setInput("");
    setError(null);
  };

  return (
    <div className="rounded-3xl border border-hairline bg-surface shadow-sm overflow-hidden flex flex-col">
      {/* Assistant Header */}
      <div className="border-b border-hairline bg-subtle/60 px-5 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-dark text-canvas flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4 text-amber-300" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-ink">
              Trove AI · Trove Match
            </h2>
            <p className="text-[11px] text-ink-muted">
              {activeMode === "gemini-grounded"
                ? "AI-assisted synthesis · Grounded strictly in Trove Hunt catalogue"
                : "Catalogue Discovery Mode · Deterministic matching on Trove Hunt products"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/decision-guide"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-hairline-strong bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink hover:border-ink transition-colors"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Decision Guide
          </Link>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline-strong bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink hover:border-ink transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            New Conversation
          </button>
        </div>
      </div>

      {/* Conversation Thread */}
      <div
        aria-live="polite"
        className="p-5 sm:p-7 space-y-6 max-h-[700px] overflow-y-auto bg-canvas/40"
      >
        {turns.map((turn) => (
          <div
            key={turn.id}
            className={`flex flex-col ${
              turn.role === "user" ? "items-end" : "items-start"
            } space-y-4`}
          >
            {/* Message Bubble */}
            <div
              className={`max-w-2xl rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                turn.role === "user"
                  ? "bg-dark text-canvas"
                  : "bg-surface border border-hairline text-ink"
              }`}
            >
              {turn.content}
            </div>

            {/* Why This, Not That? Card */}
            {turn.payload?.whyThisNotThat && (
              <div className="w-full rounded-2xl border border-hairline bg-subtle/60 p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-accent">
                  <Scale className="w-4 h-4" />
                  <span>Why This, Not That?</span>
                </div>
                <p className="font-serif text-xl text-ink">
                  {turn.payload.whyThisNotThat.pairTitle}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-surface border border-hairline p-3.5 space-y-1">
                    <p className="font-semibold text-ink">
                      {turn.payload.whyThisNotThat.productAName}
                    </p>
                    <p className="text-ink-secondary leading-relaxed">
                      {turn.payload.whyThisNotThat.productAEdge}
                    </p>
                  </div>
                  <div className="rounded-xl bg-surface border border-hairline p-3.5 space-y-1">
                    <p className="font-semibold text-ink">
                      {turn.payload.whyThisNotThat.productBName}
                    </p>
                    <p className="text-ink-secondary leading-relaxed">
                      {turn.payload.whyThisNotThat.productBEdge}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  <strong className="text-ink">Decision note:</strong>{" "}
                  {turn.payload.whyThisNotThat.decisionGuidance}
                </p>
              </div>
            )}

            {/* Comparison Table */}
            {turn.payload?.comparison && turn.payload.comparison.length > 0 && (
              <div className="w-full rounded-2xl border border-hairline bg-surface overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-hairline bg-subtle/60 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                      <th className="py-3 px-4">Product</th>
                      <th className="py-3 px-4">Price</th>
                      <th className="py-3 px-4">Best For</th>
                      <th className="py-3 px-4">Key Feature</th>
                      <th className="py-3 px-4">Limitation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline">
                    {turn.payload.comparison.map((row) => (
                      <tr key={row.slug}>
                        <td className="py-3 px-4 font-semibold text-ink">
                          <Link
                            href={`/product/${row.slug}`}
                            className="hover:text-accent underline underline-offset-4"
                          >
                            {row.name}
                          </Link>
                        </td>
                        <td className="py-3 px-4 text-ink-secondary">
                          {row.priceText}
                        </td>
                        <td className="py-3 px-4 text-ink-secondary">
                          {row.bestFor}
                        </td>
                        <td className="py-3 px-4 text-ink-secondary">
                          {row.keyFeature}
                        </td>
                        <td className="py-3 px-4 text-ink-secondary">
                          {row.limitation}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Matched Product Cards */}
            {turn.payload?.products && turn.payload.products.length > 0 && (
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
                {turn.payload.products.map((prod) => {
                  const cat = CATEGORY_MAP[prod.category];
                  return (
                    <div
                      key={prod.id}
                      className="rounded-2xl border border-hairline bg-surface overflow-hidden flex flex-col"
                    >
                      <Link
                        href={`/product/${prod.slug}`}
                        className="relative aspect-[4/3] w-full block"
                      >
                        <ProductVisual
                          src={prod.imageUrl}
                          alt={prod.name}
                          category={prod.category}
                          variant="card"
                        />
                        <span className="absolute top-3 left-3 rounded-full bg-dark/90 px-2.5 py-1 text-[10px] font-semibold text-canvas">
                          {prod.matchLabel}
                        </span>
                      </Link>
                      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                        <div className="space-y-2">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                            {cat?.name ?? prod.category} · {prod.subcategory}
                          </span>
                          <Link href={`/product/${prod.slug}`}>
                            <h3 className="text-sm font-semibold text-ink hover:text-accent transition-colors leading-snug">
                              {prod.name}
                            </h3>
                          </Link>
                          <p className="text-xs text-sage font-medium">
                            {prod.matchReason}
                          </p>
                          <div className="space-y-1 text-[11px] text-ink-secondary pt-1">
                            <p>
                              <strong className="text-ink">Consider if:</strong>{" "}
                              {prod.whoShouldConsider}
                            </p>
                            <p>
                              <strong className="text-ink">Avoid if:</strong>{" "}
                              {prod.whoShouldAvoid}
                            </p>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-hairline flex items-center justify-between gap-2 text-xs">
                          <span className="font-medium text-ink">
                            {prod.price !== null
                              ? formatInr(prod.price)
                              : "Check price on Amazon.in"}
                          </span>
                          <div className="flex items-center gap-3">
                            <Link
                              href={`/product/${prod.slug}`}
                              className="font-semibold text-ink hover:text-accent inline-flex items-center gap-1"
                            >
                              Details
                              <ArrowRight className="w-3 h-3" />
                            </Link>
                            <a
                              href={prod.amazonProductUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-accent hover:underline inline-flex items-center gap-1"
                            >
                              Amazon.in
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Refine My Match */}
            {turn.payload?.refineOptions &&
              turn.payload.refineOptions.length > 0 && (
                <div className="w-full flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mr-1">
                    Refine my match:
                  </span>
                  {turn.payload.refineOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => void submitMessage(opt)}
                      disabled={loading}
                      className="rounded-full bg-surface border border-hairline-strong px-3 py-1 text-xs font-medium text-ink hover:border-ink transition-colors disabled:opacity-50"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}

            {/* Related Guides */}
            {turn.payload?.guides && turn.payload.guides.length > 0 && (
              <div className="w-full flex flex-wrap gap-2">
                {turn.payload.guides.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guides/${g.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-xs font-medium text-ink hover:border-ink transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-accent" />
                    <span>Guide: {g.title}</span>
                  </Link>
                ))}
              </div>
            )}

            {/* Follow-up Question Chips */}
            {turn.payload?.followUpQuestions &&
              turn.payload.followUpQuestions.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {turn.payload.followUpQuestions.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void submitMessage(q)}
                      disabled={loading}
                      className="rounded-full bg-subtle border border-hairline px-3.5 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink hover:border-ink transition-colors disabled:opacity-50"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
          </div>
        ))}

        {loading && (
          <div className="flex items-start">
            <div className="rounded-2xl bg-surface border border-hairline px-4 py-3 text-xs text-ink-muted animate-pulse">
              Matching against Trove Hunt catalogue...
            </div>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-2xl bg-accent/10 border border-accent/25 px-4 py-3 text-xs font-medium text-accent"
          >
            {error}
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input & Starter Prompts */}
      <div className="border-t border-hairline bg-surface p-4 sm:p-6 space-y-3">
        <form onSubmit={handleFormSubmit} className="flex items-center gap-2">
          <label htmlFor="trove-ai-input" className="sr-only">
            Ask Trove AI what you are looking for
          </label>
          <input
            id="trove-ai-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={500}
            placeholder="Describe what you need, your budget in ₹, or products to compare..."
            className="flex-1 rounded-full border border-hairline-strong bg-canvas px-5 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            aria-label="Send message"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-dark px-5 py-3 text-sm font-medium text-canvas hover:bg-accent transition-colors disabled:opacity-50 shrink-0"
          >
            <span className="hidden sm:inline">Ask Trove AI</span>
            <Send className="w-4 h-4" />
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-medium text-ink-muted">Try:</span>
          {STARTER_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => void submitMessage(prompt)}
              disabled={loading}
              className="rounded-full border border-hairline bg-canvas px-3 py-1 text-[11px] font-medium text-ink-secondary hover:text-ink hover:border-ink transition-colors disabled:opacity-50"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
