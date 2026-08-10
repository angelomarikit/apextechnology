"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { industries } from "@/lib/constants/content";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";
import { onboardingSchema, type OnboardingInput } from "@/lib/validations/onboarding";

const DESIGN_STYLES = [
  "Modern & minimal",
  "Bold & colorful",
  "Corporate & professional",
  "Warm & approachable",
  "Playful & creative",
];

export function OnboardingForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<OnboardingInput>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      businessName: "",
      businessDescription: "",
      industry: "",
      targetCustomers: "",
      mainGoals: "",
      existingWebsite: "",
      preferredDesignStyle: "",
      competitors: "",
      requiredPages: "",
      brandColors: "",
      socialLinks: "",
      requiredFeatures: "",
      contentAvailability: "partial",
      additionalNotes: "",
    },
  });

  const industry = watch("industry");
  const designStyle = watch("preferredDesignStyle");
  const contentAvailability = watch("contentAvailability");

  const onSubmit = async (values: OnboardingInput) => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(
        "apex_onboarding_draft",
        JSON.stringify({ ...values, submittedAt: new Date().toISOString() })
      );
    }

    if (isSupabaseConfigured()) {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        await supabase
          .from("profiles")
          .update({
            company_name: values.businessName || null,
          } as never)
          .eq("id", user.id);

        await supabase
          .from("customers")
          .update({
            company_name: values.businessName || null,
            notes: [
              values.businessDescription,
              values.mainGoals,
              values.additionalNotes,
            ]
              .filter(Boolean)
              .join("\n\n"),
          } as never)
          .eq("profile_id", user.id);
      }
    } else {
      await new Promise((resolve) => setTimeout(resolve, 400));
    }

    toast.success("Onboarding submitted", {
      description: `Thanks! We're tailoring your project for ${values.businessName}.`,
    });
    router.push("/dashboard");
  };

  return (
    <Card>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="businessName">Business name</Label>
              <Input
                id="businessName"
                placeholder="Your Business Inc."
                aria-invalid={Boolean(errors.businessName)}
                {...register("businessName")}
              />
              {errors.businessName ? (
                <p className="text-xs text-destructive">{errors.businessName.message}</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="industry">Industry</Label>
              <Select value={industry} onValueChange={(value) => setValue("industry", value)}>
                <SelectTrigger id="industry" aria-invalid={Boolean(errors.industry)}>
                  <SelectValue placeholder="Select your industry" />
                </SelectTrigger>
                <SelectContent>
                  {industries.map((item) => (
                    <SelectItem key={item.slug} value={item.slug}>
                      {item.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.industry ? (
                <p className="text-xs text-destructive">{errors.industry.message}</p>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="businessDescription">Business description</Label>
            <Textarea
              id="businessDescription"
              rows={3}
              placeholder="What does your business do, and who do you serve?"
              aria-invalid={Boolean(errors.businessDescription)}
              {...register("businessDescription")}
            />
            {errors.businessDescription ? (
              <p className="text-xs text-destructive">{errors.businessDescription.message}</p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="targetCustomers">Target customers</Label>
            <Input
              id="targetCustomers"
              placeholder="Who are you trying to reach?"
              aria-invalid={Boolean(errors.targetCustomers)}
              {...register("targetCustomers")}
            />
            {errors.targetCustomers ? (
              <p className="text-xs text-destructive">{errors.targetCustomers.message}</p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="mainGoals">Main goals for this project</Label>
            <Textarea
              id="mainGoals"
              rows={3}
              placeholder="More leads, online sales, brand credibility, etc."
              aria-invalid={Boolean(errors.mainGoals)}
              {...register("mainGoals")}
            />
            {errors.mainGoals ? (
              <p className="text-xs text-destructive">{errors.mainGoals.message}</p>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="existingWebsite">Existing website (optional)</Label>
              <Input
                id="existingWebsite"
                placeholder="https://"
                aria-invalid={Boolean(errors.existingWebsite)}
                {...register("existingWebsite")}
              />
              {errors.existingWebsite ? (
                <p className="text-xs text-destructive">{errors.existingWebsite.message}</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="preferredDesignStyle">Preferred design style</Label>
              <Select
                value={designStyle}
                onValueChange={(value) => setValue("preferredDesignStyle", value)}
              >
                <SelectTrigger id="preferredDesignStyle" aria-invalid={Boolean(errors.preferredDesignStyle)}>
                  <SelectValue placeholder="Select a style" />
                </SelectTrigger>
                <SelectContent>
                  {DESIGN_STYLES.map((style) => (
                    <SelectItem key={style} value={style}>
                      {style}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.preferredDesignStyle ? (
                <p className="text-xs text-destructive">{errors.preferredDesignStyle.message}</p>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="competitors">Competitors (optional)</Label>
            <Input
              id="competitors"
              placeholder="Businesses or websites you admire or compete with"
              {...register("competitors")}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="requiredPages">Pages you need</Label>
            <Input
              id="requiredPages"
              placeholder="Home, About, Services, Contact…"
              aria-invalid={Boolean(errors.requiredPages)}
              {...register("requiredPages")}
            />
            {errors.requiredPages ? (
              <p className="text-xs text-destructive">{errors.requiredPages.message}</p>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="brandColors">Brand colors (optional)</Label>
              <Input id="brandColors" placeholder="e.g. Navy blue, white, gold" {...register("brandColors")} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="socialLinks">Social links (optional)</Label>
              <Input id="socialLinks" placeholder="Facebook, Instagram, etc." {...register("socialLinks")} />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="requiredFeatures">Required features (optional)</Label>
            <Textarea
              id="requiredFeatures"
              rows={3}
              placeholder="Booking, ecommerce, live chat, multi-language, etc."
              {...register("requiredFeatures")}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="contentAvailability">Content readiness</Label>
            <Select
              value={contentAvailability}
              onValueChange={(value) =>
                setValue("contentAvailability", value as OnboardingInput["contentAvailability"])
              }
            >
              <SelectTrigger id="contentAvailability">
                <SelectValue placeholder="Select an option" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ready">All content is ready</SelectItem>
                <SelectItem value="partial">Some content is ready</SelectItem>
                <SelectItem value="need_help">I need help creating content</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="additionalNotes">Additional notes (optional)</Label>
            <Textarea
              id="additionalNotes"
              rows={3}
              placeholder="Anything else we should know before we start?"
              {...register("additionalNotes")}
            />
          </div>

          <div className="flex justify-end">
            <Button type="submit" loading={isSubmitting}>
              Submit onboarding details
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
