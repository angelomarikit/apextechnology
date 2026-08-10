import { z } from "zod";

export const serviceRequestSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters").max(120),
  requestType: z.enum(["new_service", "task", "change", "support_related", "other"]),
  serviceName: z.string().min(1, "Select a service"),
  priority: z.enum(["low", "medium", "high", "urgent"]),
  description: z
    .string()
    .min(20, "Please describe what you need in at least 20 characters")
    .max(5000),
  selectedOptionIds: z.array(z.string()),
  payNow: z.boolean().optional(),
});

export type ServiceRequestInput = z.infer<typeof serviceRequestSchema>;
