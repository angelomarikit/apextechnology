import { z } from "zod";

export const contactSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(7, "Enter a valid phone number").optional().or(z.literal("")),
  businessName: z.string().min(2, "Business name is required"),
  serviceInterest: z.string().min(1, "Select a service"),
  budgetRange: z.string().min(1, "Select a budget range"),
  preferredContact: z.enum(["email", "phone", "whatsapp"]),
  message: z
    .string()
    .min(20, "Please provide at least 20 characters about your needs")
    .max(2000, "Message is too long"),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const ticketSchema = z.object({
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  category: z.enum([
    "billing",
    "technical",
    "project",
    "subscription",
    "general",
  ]),
  priority: z.enum(["low", "medium", "high", "urgent"]),
  description: z
    .string()
    .min(20, "Please describe the issue in at least 20 characters")
    .max(5000),
});

export type TicketInput = z.infer<typeof ticketSchema>;
