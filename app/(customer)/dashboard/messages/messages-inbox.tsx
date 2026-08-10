"use client";

import * as React from "react";
import { MessageSquare, Send } from "lucide-react";
import { toast } from "sonner";

import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import type { DemoMessageThread } from "@/lib/demo/dashboard-data";
import { cn } from "@/lib/utilities/cn";
import { formatRelative } from "@/lib/utilities/format";

export function MessagesInbox({ threads }: { threads: DemoMessageThread[] }) {
  const [items, setItems] = React.useState(threads);
  const [selectedId, setSelectedId] = React.useState(threads[0]?.id ?? null);
  const [draft, setDraft] = React.useState("");

  React.useEffect(() => {
    setItems(threads);
    setSelectedId((current) =>
      current && threads.some((thread) => thread.id === current)
        ? current
        : (threads[0]?.id ?? null)
    );
  }, [threads]);

  const selected = items.find((thread) => thread.id === selectedId) ?? null;

  const handleSend = () => {
    if (!draft.trim() || !selectedId) return;
    const body = draft.trim();
    setItems((current) =>
      current.map((thread) =>
        thread.id === selectedId
          ? {
              ...thread,
              unread: false,
              lastMessageAt: new Date().toISOString(),
              messages: [
                ...thread.messages,
                {
                  id: `local-${Date.now()}`,
                  from: "You",
                  body,
                  sentAt: new Date().toISOString(),
                  isTeam: false,
                },
              ],
            }
          : thread
      )
    );
    toast.success("Message sent", {
      description: "Your reply was added to this conversation.",
    });
    setDraft("");
  };

  if (items.length === 0) {
    return <EmptyState icon={MessageSquare} title="No conversations yet" />;
  }

  return (
    <Card className="grid overflow-hidden lg:grid-cols-[22rem_1fr]">
      <div className="flex max-h-[36rem] flex-col divide-y divide-border overflow-y-auto border-b border-border lg:max-h-[42rem] lg:border-b-0 lg:border-r">
        {items.map((thread) => (
          <button
            key={thread.id}
            type="button"
            onClick={() => setSelectedId(thread.id)}
            className={cn(
              "flex flex-col gap-1 px-4 py-3 text-left transition-colors hover:bg-muted/50",
              selectedId === thread.id && "bg-muted/70"
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-sm font-medium text-foreground">
                {thread.subject}
              </span>
              {thread.unread ? <span className="size-2 shrink-0 rounded-full bg-accent" /> : null}
            </div>
            <span className="truncate text-xs text-muted-foreground">
              {thread.projectTitle ?? "General"}
            </span>
            <span className="text-xs text-muted-foreground">
              {formatRelative(thread.lastMessageAt)}
            </span>
          </button>
        ))}
      </div>

      <div className="flex flex-col">
        {selected ? (
          <>
            <div className="border-b border-border p-4">
              <p className="text-sm font-semibold text-foreground">{selected.subject}</p>
              <p className="text-xs text-muted-foreground">
                {selected.participants.join(", ")}
              </p>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto p-4">
              {selected.messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex flex-col gap-1 rounded-md border p-3 text-sm",
                    message.isTeam
                      ? "border-border bg-muted/40"
                      : "ml-auto max-w-[85%] border-accent/30 bg-accent/5"
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium text-foreground">{message.from}</span>
                    <span className="text-xs text-muted-foreground">
                      {formatRelative(message.sentAt)}
                    </span>
                  </div>
                  <p className="text-muted-foreground">{message.body}</p>
                </div>
              ))}
            </div>
            <div className="flex items-end gap-2 border-t border-border p-4">
              <Textarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Write a reply…"
                className="min-h-[44px] flex-1 resize-none"
                rows={1}
              />
              <Button onClick={handleSend} size="icon" aria-label="Send message">
                <Send className="size-4" />
              </Button>
            </div>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center p-6">
            <EmptyState title="Select a conversation" />
          </div>
        )}
      </div>
    </Card>
  );
}
