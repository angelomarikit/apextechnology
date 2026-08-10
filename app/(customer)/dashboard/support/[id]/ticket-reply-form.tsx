"use client";

import * as React from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";

export function TicketReplyForm({
  ticketId,
  onReply,
}: {
  ticketId: string;
  onReply?: (body: string) => void;
}) {
  const [reply, setReply] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!reply.trim()) return;

    setSubmitting(true);
    const body = reply.trim();

    try {
      if (isSupabaseConfigured() && !ticketId.startsWith("tck_")) {
        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
          toast.error("Please sign in again to reply.");
          return;
        }

        const { error } = await supabase.from("ticket_replies").insert({
          ticket_id: ticketId,
          author_id: user.id,
          message: body,
          is_internal_note: false,
        } as never);

        if (error) {
          toast.error("Could not send reply", { description: error.message });
          return;
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 350));
      }

      onReply?.(body);
      setReply("");
      toast.success("Reply sent");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <Textarea
            value={reply}
            onChange={(event) => setReply(event.target.value)}
            placeholder="Write a reply…"
            rows={4}
          />
          <div className="flex justify-end">
            <Button type="submit" loading={submitting}>
              <Send className="mr-1 size-4" />
              Send reply
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
