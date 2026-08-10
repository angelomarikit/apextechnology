"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bot,
  LifeBuoy,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utilities/cn";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const SUGGESTIONS = [
  "How do subscriptions work?",
  "Where do I pay my invoice?",
  "How do I request a website update?",
  "How do I contact support?",
];

export function HelpAssistant() {
  const [open, setOpen] = React.useState(false);
  const [nudgeVisible, setNudgeVisible] = React.useState(false);
  const [draft, setDraft] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const welcomeMessage = React.useMemo<ChatMessage>(
    () => ({
      id: "welcome",
      role: "assistant",
      content:
        "Hi! I’m Apex Assistant. Ask about plans, billing, requests, or support — or jump straight to a teammate.",
    }),
    []
  );
  const [messages, setMessages] = React.useState<ChatMessage[]>([welcomeMessage]);
  const endRef = React.useRef<HTMLDivElement>(null);
  const hasConversation = messages.some((message) => message.id !== "welcome");

  React.useEffect(() => {
    const timer = window.setTimeout(() => setNudgeVisible(true), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  React.useEffect(() => {
    if (!open) return;
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open, loading]);

  const handleBack = () => {
    if (hasConversation || loading) {
      setLoading(false);
      setDraft("");
      setMessages([welcomeMessage]);
      return;
    }
    setOpen(false);
  };

  const sendMessage = async (text: string) => {
    const content = text.trim();
    if (!content || loading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content,
    };

    const nextHistory = [...messages, userMessage]
      .filter((item) => item.id !== "welcome")
      .slice(-10)
      .map((item) => ({ role: item.role, content: item.content }));

    setMessages((current) => [...current, userMessage]);
    setDraft("");
    setLoading(true);

    try {
      const response = await fetch("/api/customer/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: content,
          history: nextHistory,
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      setMessages((current) => [
        ...current,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content:
            data.reply ??
            data.error ??
            "I couldn’t answer that just now. Please try Support instead.",
        },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content:
            "Something went wrong sending that. You can still reach us in Support or Messages.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open ? (
        <div className="pointer-events-auto flex h-[min(34rem,calc(100vh-6rem))] w-[min(100vw-2rem,22.5rem)] flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl">
          <div className="flex items-start justify-between gap-3 bg-primary px-4 py-3 text-primary-foreground">
            <div className="flex items-start gap-2">
              <button
                type="button"
                onClick={handleBack}
                className="mt-0.5 rounded-md p-1.5 text-primary-foreground/80 hover:bg-white/10 hover:text-primary-foreground"
                aria-label={
                  hasConversation ? "Back to assistant home" : "Close assistant"
                }
              >
                <ArrowLeft className="size-4" />
              </button>
              <div className="mt-0.5 flex size-9 items-center justify-center rounded-full bg-white/15">
                <Bot className="size-4" />
              </div>
              <div>
                <p className="text-sm font-semibold">Apex Assistant</p>
                <p className="text-xs text-primary-foreground/75">
                  Ask a question anytime
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-md p-1 text-primary-foreground/80 hover:bg-white/10 hover:text-primary-foreground"
              aria-label="Close assistant"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto px-3 py-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-relaxed",
                  message.role === "assistant"
                    ? "bg-muted text-foreground"
                    : "ml-auto bg-accent text-accent-foreground"
                )}
              >
                {message.content}
              </div>
            ))}
            {loading ? (
              <div className="inline-flex items-center gap-2 rounded-2xl bg-muted px-3 py-2 text-xs text-muted-foreground">
                <Sparkles className="size-3.5 animate-pulse" />
                Thinking…
              </div>
            ) : null}
            <div ref={endRef} />
          </div>

          {!loading && messages.length < 3 ? (
            <div className="flex flex-wrap gap-2 border-t border-border px-3 py-2">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => void sendMessage(suggestion)}
                  className="rounded-full border border-border bg-background px-2.5 py-1 text-[11px] text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          ) : null}

          <div className="border-t border-border p-3">
            <form
              className="flex items-end gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                void sendMessage(draft);
              }}
            >
              <Textarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Type your question…"
                rows={2}
                className="min-h-[2.75rem] resize-none"
              />
              <Button
                type="submit"
                size="icon"
                disabled={loading || !draft.trim()}
                aria-label="Send message"
              >
                <Send className="size-4" />
              </Button>
            </form>
            <div className="mt-2 flex gap-2">
              <Button asChild variant="outline" size="sm" className="flex-1">
                <Link href="/dashboard/support/new" onClick={() => setOpen(false)}>
                  <LifeBuoy className="size-3.5" />
                  Support
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm" className="flex-1">
                <Link href="/dashboard/messages" onClick={() => setOpen(false)}>
                  <MessageCircle className="size-3.5" />
                  Messages
                </Link>
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {!open && nudgeVisible ? (
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            setNudgeVisible(false);
          }}
          className="pointer-events-auto max-w-[16rem] rounded-2xl border border-border bg-surface px-3 py-2 text-left text-xs text-foreground shadow-lg transition hover:border-accent/40"
        >
          <span className="font-semibold">Have a question?</span>
          <span className="mt-0.5 block text-muted-foreground">
            Message us here — billing, plans, or support.
          </span>
        </button>
      ) : null}

      <Button
        type="button"
        size="lg"
        onClick={() => {
          setOpen((value) => !value);
          setNudgeVisible(false);
        }}
        className="pointer-events-auto h-14 rounded-full px-5 shadow-xl"
        aria-expanded={open}
        aria-label={open ? "Close help assistant" : "Open help assistant"}
      >
        {open ? <X className="size-5" /> : <MessageCircle className="size-5" />}
        <span className="hidden sm:inline">{open ? "Close" : "Ask Apex"}</span>
      </Button>
    </div>
  );
}
