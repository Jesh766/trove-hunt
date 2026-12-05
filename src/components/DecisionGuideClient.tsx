"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Gift,
  Monitor,
  SkipForward,
  Sparkles,
} from "lucide-react";

type FlowId = "gift" | "desk" | "travel";

interface StepConfig {
  id: string;
  question: string;
  options: string[];
}

const FLOWS: Record<
  FlowId,
  {
    title: string;
    subtitle: string;
    Icon: typeof Gift;
    steps: StepConfig[];
  }
> = {
  gift: {
    title: "Gift Finder",
    subtitle: "Find a thoughtful gift matched to recipient, occasion, and budget.",
    Icon: Gift,
    steps: [
      {
        id: "recipient",
        question: "Who are you shopping for?",
        options: ["Brother", "Sister", "Girlfriend", "Friend", "Colleague"],
      },
      {
        id: "interest",
        question: "What kind of things do they enjoy?",
        options: [
          "Tech & Desk Gear",
          "Coffee & Kitchen",
          "Reading & Books",
          "Personal Care & Grooming",
        ],
      },
      {
        id: "budget",
        question: "What is your approximate budget?",
        options: ["Under ₹500", "Under ₹1,000", "Under ₹2,000", "Under ₹5,000"],
      },
    ],
  },
  desk: {
    title: "Desk Setup Finder",
    subtitle: "Narrow down lighting, ergonomic stands, and wireless peripherals.",
    Icon: Monitor,
    steps: [
      {
        id: "purpose",
        question: "What is the desk primarily used for?",
        options: ["Work from Home", "Study & College", "Creative & Coding"],
      },
      {
        id: "priority",
        question: "What would improve your setup most right now?",
        options: [
          "Monitor Lighting & Eye Care",
          "Ergonomic Laptop Stand",
          "Wireless Keyboard & Mouse",
          "Desk Maintenance & Notes",
        ],
      },
      {
        id: "budget",
        question: "What is your target budget?",
        options: ["Under ₹1,000", "Under ₹2,000", "Under ₹5,000", "Flexible"],
      },
    ],
  },
  travel: {
    title: "Travel & Carry Finder",
    subtitle: "Compact essentials for commutes, flights, and hostel stays.",
    Icon: Compass,
    steps: [
      {
        id: "context",
        question: "Where will you use it most?",
        options: ["Flights & Hotel Stays", "Daily Office Commute", "Hostel & Dorm"],
      },
      {
        id: "priority",
        question: "Which category do you need?",
        options: [
          "Power Bank & Fast Charging",
          "Portable Kettle or Flask",
          "Reading & Compact Audio",
        ],
      },
      {
        id: "budget",
        question: "What is your budget?",
        options: ["Under ₹1,000", "Under ₹2,000", "Under ₹5,000", "Flexible"],
      },
    ],
  },
};

export function DecisionGuideClient() {
  const [flow, setFlow] = useState<FlowId | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const router = useRouter();

  const currentFlow = flow ? FLOWS[flow] : null;
  const currentStep = currentFlow ? currentFlow.steps[stepIndex] : null;

  const finishAndLaunchAssistant = (
    selectedFlow: FlowId,
    finalAnswers: Record<string, string>
  ) => {
    const parts: string[] = [];

    if (selectedFlow === "gift") {
      parts.push("Help me find a gift");
      if (finalAnswers.recipient) parts.push(`for my ${finalAnswers.recipient.toLowerCase()}`);
      if (finalAnswers.interest) parts.push(`who likes ${finalAnswers.interest.toLowerCase()}`);
      if (finalAnswers.budget && finalAnswers.budget !== "Flexible") {
        parts.push(finalAnswers.budget.toLowerCase());
      }
    } else if (selectedFlow === "desk") {
      parts.push("Upgrade my desk setup");
      if (finalAnswers.purpose) parts.push(`for ${finalAnswers.purpose.toLowerCase()}`);
      if (finalAnswers.priority) parts.push(`focusing on ${finalAnswers.priority.toLowerCase()}`);
      if (finalAnswers.budget && finalAnswers.budget !== "Flexible") {
        parts.push(finalAnswers.budget.toLowerCase());
      }
    } else {
      parts.push("Suggest compact travel essentials");
      if (finalAnswers.context) parts.push(`for ${finalAnswers.context.toLowerCase()}`);
      if (finalAnswers.priority) parts.push(`with ${finalAnswers.priority.toLowerCase()}`);
      if (finalAnswers.budget && finalAnswers.budget !== "Flexible") {
        parts.push(finalAnswers.budget.toLowerCase());
      }
    }

    const query = parts.join(" ");
    router.push(`/assistant?q=${encodeURIComponent(query)}`);
  };

  const handleSelectOption = (option: string) => {
    if (!flow || !currentFlow || !currentStep) return;
    const nextAnswers = { ...answers, [currentStep.id]: option };
    setAnswers(nextAnswers);

    if (stepIndex + 1 < currentFlow.steps.length) {
      setStepIndex(stepIndex + 1);
    } else {
      finishAndLaunchAssistant(flow, nextAnswers);
    }
  };

  const handleSkip = () => {
    if (!flow || !currentFlow) return;
    if (stepIndex + 1 < currentFlow.steps.length) {
      setStepIndex(stepIndex + 1);
    } else {
      finishAndLaunchAssistant(flow, answers);
    }
  };

  if (!flow || !currentFlow || !currentStep) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {(Object.entries(FLOWS) as [FlowId, (typeof FLOWS)[FlowId]][]).map(
          ([id, item]) => {
            const Icon = item.Icon;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setFlow(id);
                  setStepIndex(0);
                  setAnswers({});
                }}
                className="group text-left rounded-3xl border border-hairline bg-surface p-7 hover:border-ink hover:shadow-[0_12px_32px_-12px_rgba(20,20,19,0.08)] transition-all flex flex-col justify-between min-h-[210px]"
              >
                <div className="space-y-3">
                  <div className="h-10 w-10 rounded-full bg-subtle border border-hairline flex items-center justify-center text-accent">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="font-serif text-2xl text-ink group-hover:text-accent transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-ink group-hover:text-accent">
                  Start 3-step guide
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            );
          }
        )}
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto rounded-3xl border border-hairline bg-surface p-7 sm:p-10 space-y-8 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            if (stepIndex > 0) {
              setStepIndex(stepIndex - 1);
            } else {
              setFlow(null);
            }
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-ink"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back
        </button>

        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          {currentFlow.title} · Step {stepIndex + 1} of {currentFlow.steps.length}
        </span>
      </div>

      <div className="space-y-5">
        <h2 className="font-serif text-3xl text-ink leading-tight">
          {currentStep.question}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {currentStep.options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => handleSelectOption(opt)}
              className="rounded-2xl border border-hairline-strong bg-canvas px-5 py-4 text-left text-sm font-medium text-ink hover:border-ink hover:bg-subtle transition-colors flex items-center justify-between gap-2"
            >
              <span>{opt}</span>
              <ArrowRight className="w-4 h-4 text-ink-muted shrink-0" />
            </button>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleSkip}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors"
        >
          <SkipForward className="w-3.5 h-3.5" />
          Skip this question
        </button>

        <button
          type="button"
          onClick={() => finishAndLaunchAssistant(flow, answers)}
          className="inline-flex items-center gap-1.5 rounded-full bg-dark px-5 py-2.5 text-xs font-medium text-canvas hover:bg-accent transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          Find My Trove Match Now
        </button>
      </div>
    </div>
  );
}
