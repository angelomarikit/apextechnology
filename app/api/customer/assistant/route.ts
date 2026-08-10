import { NextResponse } from "next/server";
import { z } from "zod";

import { faqs } from "@/lib/constants/content";
import { getSession } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";
import {
  generateText,
  isOpenAIConfigured,
} from "@/services/integrations/openai";

const bodySchema = z.object({
  message: z.string().min(1).max(1000),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(2000),
      })
    )
    .max(12)
    .optional(),
});

function findFaqAnswer(message: string) {
  const normalized = message.toLowerCase();
  const scored = faqs
    .map((faq) => {
      const haystack = `${faq.question} ${faq.answer} ${faq.category}`.toLowerCase();
      const words = normalized.split(/\W+/).filter((word) => word.length > 3);
      const score = words.reduce(
        (total, word) => total + (haystack.includes(word) ? 1 : 0),
        0
      );
      return { faq, score };
    })
    .sort((a, b) => b.score - a.score);

  return scored[0] && scored[0].score >= 2 ? scored[0].faq : null;
}

function buildFallbackReply(message: string) {
  const faq = findFaqAnswer(message);
  if (faq) {
    return `${faq.answer}\n\nNeed more help? Open a support ticket from Support, or ask me another question.`;
  }

  const lower = message.toLowerCase();
  if (/(bill|invoice|pay|payment)/.test(lower)) {
    return "You can review invoices under Billing and payment history under Payments. If a charge looks wrong, open a Support ticket and our team will check it.";
  }
  if (/(subscribe|plan|service|pricing)/.test(lower)) {
    return "Browse available plans under Browse services, then submit a request for the plan you want. Our team will confirm onboarding next steps.";
  }
  if (/(request|task|change|update)/.test(lower)) {
    return "Use Requests → New request to ask for a task, change, or new service tied to your subscription. Staff will review and update the status there.";
  }
  if (/(contract|agreement)/.test(lower)) {
    return "Active subscription agreements appear under Contracts. If something is missing, message Support and we’ll attach the latest copy.";
  }

  return "Thanks for your message. I can help with subscriptions, billing, requests, and support. Try asking about a plan, invoice, or task — or open Support for a human teammate.";
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid message." }, { status: 400 });
    }

    if (isSupabaseConfigured()) {
      const session = await getSession();
      if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
    }

    const { message, history = [] } = parsed.data;
    const faqContext = faqs
      .slice(0, 8)
      .map((faq) => `Q: ${faq.question}\nA: ${faq.answer}`)
      .join("\n\n");

    if (isOpenAIConfigured()) {
      const historyText = history
        .map((item) => `${item.role}: ${item.content}`)
        .join("\n");

      const result = await generateText({
        system: `You are Apex Assistant for Apex Technology customers in the Philippines.
Be concise, friendly, and practical. Help with subscriptions, billing, contracts, service requests, and support.
If the customer needs a human, direct them to Dashboard → Support or Messages.
Use this FAQ knowledge when relevant:\n\n${faqContext}`,
        prompt: `${historyText ? `Conversation so far:\n${historyText}\n\n` : ""}Customer: ${message}`,
      });

      if (result.ok) {
        return NextResponse.json({
          reply: result.text,
          mode: "ai",
        });
      }
    }

    return NextResponse.json({
      reply: buildFallbackReply(message),
      mode: "guide",
    });
  } catch {
    return NextResponse.json(
      { error: "Assistant is unavailable right now." },
      { status: 500 }
    );
  }
}
