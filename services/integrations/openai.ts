/**
 * OpenAI integration for the customer help assistant.
 */

export function isOpenAIConfigured() {
  return Boolean(process.env.OPENAI_API_KEY);
}

export async function generateText(input: {
  prompt: string;
  system?: string;
}) {
  if (!isOpenAIConfigured()) {
    return {
      ok: false as const,
      error: "OPENAI_API_KEY is not configured.",
    };
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        temperature: 0.4,
        messages: [
          ...(input.system
            ? [{ role: "system" as const, content: input.system }]
            : []),
          { role: "user" as const, content: input.prompt },
        ],
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      return {
        ok: false as const,
        error: `OpenAI request failed (${response.status}): ${detail.slice(0, 200)}`,
      };
    }

    const json = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = json.choices?.[0]?.message?.content?.trim();

    if (!text) {
      return { ok: false as const, error: "OpenAI returned an empty response." };
    }

    return { ok: true as const, text };
  } catch (error) {
    return {
      ok: false as const,
      error:
        error instanceof Error ? error.message : "OpenAI request failed unexpectedly.",
    };
  }
}
