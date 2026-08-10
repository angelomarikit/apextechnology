import { z } from "zod";

export const onboardingSchema = z.object({
  businessName: z.string().min(2, "Business name is required"),
  businessDescription: z
    .string()
    .min(20, "Describe your business in at least 20 characters"),
  industry: z.string().min(1, "Select an industry"),
  targetCustomers: z.string().min(5, "Describe your target customers"),
  mainGoals: z.string().min(10, "Share your main goals"),
  existingWebsite: z.string().url("Enter a valid URL").optional().or(z.literal("")),
  preferredDesignStyle: z.string().min(1, "Select a design style"),
  competitors: z.string().optional(),
  requiredPages: z.string().min(3, "List the pages you need"),
  brandColors: z.string().optional(),
  socialLinks: z.string().optional(),
  requiredFeatures: z.string().optional(),
  contentAvailability: z.enum(["ready", "partial", "need_help"]),
  additionalNotes: z.string().optional(),
});

export type OnboardingInput = z.infer<typeof onboardingSchema>;
