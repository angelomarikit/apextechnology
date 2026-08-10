"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";
import { ticketSchema, type TicketInput } from "@/lib/validations/contact";

export function NewTicketForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<TicketInput>({
    resolver: zodResolver(ticketSchema),
    defaultValues: {
      subject: "",
      category: "general",
      priority: "medium",
      description: "",
    },
  });

  const category = watch("category");
  const priority = watch("priority");

  const onSubmit = async (values: TicketInput) => {
    if (isSupabaseConfigured()) {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        toast.error("Please sign in again to submit a ticket.");
        return;
      }

      const { data: customer } = await supabase
        .from("customers")
        .select("id")
        .eq("profile_id", user.id)
        .maybeSingle();

      const customerId = (customer as { id?: string } | null)?.id;
      if (!customerId) {
        toast.error("No customer profile found for this account.");
        return;
      }

      const { data, error } = await supabase
        .from("support_tickets")
        .insert({
          customer_id: customerId,
          subject: values.subject,
          description: `[${values.category}] ${values.description}`,
          priority: values.priority,
          status: "open",
        } as never)
        .select("id")
        .maybeSingle();

      if (error) {
        toast.error("Could not submit ticket", { description: error.message });
        return;
      }

      const ticketId = (data as { id?: string } | null)?.id;
      toast.success("Ticket submitted", {
        description: ticketId
          ? `Ticket TCK-${ticketId.slice(0, 8).toUpperCase()} was created.`
          : "Your support request was created.",
      });
      router.push("/dashboard/support");
      return;
    }

    await new Promise((resolve) => setTimeout(resolve, 400));
    toast.success("Ticket submitted", {
      description: `Demo ticket created for "${values.subject}".`,
    });
    router.push("/dashboard/support");
  };

  return (
    <Card>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              placeholder="Briefly describe the issue"
              aria-invalid={Boolean(errors.subject)}
              {...register("subject")}
            />
            {errors.subject ? (
              <p className="text-xs text-destructive">{errors.subject.message}</p>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="category">Category</Label>
              <Select
                value={category}
                onValueChange={(value) => setValue("category", value as TicketInput["category"])}
              >
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="billing">Billing</SelectItem>
                  <SelectItem value="technical">Technical</SelectItem>
                  <SelectItem value="project">Project</SelectItem>
                  <SelectItem value="subscription">Subscription</SelectItem>
                  <SelectItem value="general">General</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="priority">Priority</Label>
              <Select
                value={priority}
                onValueChange={(value) => setValue("priority", value as TicketInput["priority"])}
              >
                <SelectTrigger id="priority">
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              rows={6}
              placeholder="Share as much detail as possible — steps to reproduce, screenshots, or links help us resolve it faster."
              aria-invalid={Boolean(errors.description)}
              {...register("description")}
            />
            {errors.description ? (
              <p className="text-xs text-destructive">{errors.description.message}</p>
            ) : null}
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => router.push("/dashboard/support")}>
              Cancel
            </Button>
            <Button type="submit" loading={isSubmitting}>
              Submit ticket
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
