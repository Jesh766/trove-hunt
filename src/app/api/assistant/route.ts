import { NextRequest, NextResponse } from "next/server";
import { AssistantMessage, runTroveAssistant } from "@/lib/ai-assistant";
import { checkRateLimit } from "@/lib/rate-limit";

function sanitizeText(input: string): string {
  return input.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, 500);
}

export async function POST(request: NextRequest) {
  const rl = await checkRateLimit(request, {
    namespace: "trove-ai",
    windowMs: 60_000,
    maxRequests: 25,
  });

  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment and try again." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const rawMessage = typeof body?.message === "string" ? body.message : "";
    const message = sanitizeText(rawMessage);

    if (!message) {
      return NextResponse.json(
        { error: "Please enter a shopping question or product request." },
        { status: 400 }
      );
    }

    const rawHistory = Array.isArray(body?.history) ? body.history : [];
    const history: AssistantMessage[] = rawHistory
      .slice(-8)
      .filter(
        (m: unknown): m is AssistantMessage =>
          typeof m === "object" &&
          m !== null &&
          ((m as AssistantMessage).role === "user" ||
            (m as AssistantMessage).role === "assistant") &&
          typeof (m as AssistantMessage).content === "string"
      )
      .map((m: AssistantMessage) => ({
        role: m.role,
        content: sanitizeText(m.content),
      }));

    const result = await runTroveAssistant(message, history);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request right now." },
      { status: 400 }
    );
  }
}
