"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { ServiceConfigurator } from "@/components/dashboard/service-configurator";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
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
import {
  defaultSelectedOptionIds,
  getConfiguratorForService,
} from "@/lib/constants/service-configurator";
import { services } from "@/lib/constants/services";
import {
  computeServiceQuote,
  formatQuoteBreakdown,
} from "@/lib/payments/compute-service-quote";
import {
  pesosToCentavos,
  resolveRequestAmountPesos,
} from "@/lib/payments/pricing";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";
import { formatCurrency } from "@/lib/utilities/format";
import {
  serviceRequestSchema,
  type ServiceRequestInput,
} from "@/lib/validations/service-request";

const REQUEST_TYPES: { value: ServiceRequestInput["requestType"]; label: string }[] = [
  { value: "task", label: "Task / to-do" },
  { value: "change", label: "Change request" },
  { value: "new_service", label: "New service / plan" },
  { value: "support_related", label: "Support related" },
  { value: "other", label: "Other" },
];

function resolveDefaultService(defaultService?: string) {
  if (!defaultService) return "";
  const byName = services.find(
    (service) => service.name.toLowerCase() === defaultService.toLowerCase()
  );
  if (byName) return byName.name;
  const bySlug = services.find((service) => service.slug === defaultService);
  if (bySlug) return bySlug.name;
  const configurator = getConfiguratorForService(defaultService);
  return configurator?.serviceName ?? defaultService;
}

export function NewRequestForm({
  defaultType,
  defaultService,
}: {
  defaultType?: string;
  defaultService?: string;
}) {
  const router = useRouter();
  const initialType = REQUEST_TYPES.some((item) => item.value === defaultType)
    ? (defaultType as ServiceRequestInput["requestType"])
    : "task";
  const initialService = resolveDefaultService(defaultService);
  const initialConfigurator = initialService
    ? getConfiguratorForService(initialService)
    : null;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ServiceRequestInput>({
    resolver: zodResolver(serviceRequestSchema),
    defaultValues: {
      title: initialService ? `${initialService} request` : "",
      requestType: initialType,
      serviceName: initialService || "",
      priority: "medium",
      description: "",
      selectedOptionIds: initialConfigurator
        ? defaultSelectedOptionIds(initialConfigurator)
        : [],
      payNow: initialType === "new_service",
    },
  });

  const requestType = watch("requestType");
  const serviceName = watch("serviceName");
  const priority = watch("priority");
  const payNow = watch("payNow");
  const watchedOptionIds = watch("selectedOptionIds");
  const selectedOptionIds = useMemo(
    () => watchedOptionIds ?? [],
    [watchedOptionIds]
  );
  const description = watch("description");

  const configurator = useMemo(
    () => (serviceName ? getConfiguratorForService(serviceName) : null),
    [serviceName]
  );

  const quote = useMemo(() => {
    if (!serviceName || !configurator) return null;
    return computeServiceQuote({ serviceName, selectedOptionIds });
  }, [serviceName, configurator, selectedOptionIds]);

  const estimate = quote
    ? quote.total
    : serviceName
      ? resolveRequestAmountPesos({ requestType, serviceName, selectedOptionIds })
      : null;

  const showConfigurator =
    Boolean(configurator) &&
    (requestType === "new_service" || Boolean(serviceName));

  useEffect(() => {
    if (!serviceName) {
      setValue("selectedOptionIds", []);
      return;
    }
    const next = getConfiguratorForService(serviceName);
    setValue(
      "selectedOptionIds",
      next ? defaultSelectedOptionIds(next) : [],
      { shouldValidate: true }
    );
  }, [serviceName, setValue]);

  const startCheckout = async (requestId: string) => {
    const response = await fetch("/api/payments/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ requestId }),
    });
    const data = (await response.json()) as {
      checkoutUrl?: string;
      error?: string;
    };

    if (!response.ok || !data.checkoutUrl) {
      toast.error("Request saved, but checkout failed", {
        description: data.error ?? "You can pay later from Requests.",
      });
      router.push("/dashboard/requests");
      return;
    }

    window.location.href = data.checkoutUrl;
  };

  const onSubmit = async (values: ServiceRequestInput) => {
    const computedQuote = getConfiguratorForService(values.serviceName)
      ? computeServiceQuote({
          serviceName: values.serviceName,
          selectedOptionIds: values.selectedOptionIds ?? [],
        })
      : null;

    const amountPesos =
      computedQuote?.total ??
      resolveRequestAmountPesos({
        requestType: values.requestType,
        serviceName: values.serviceName,
        selectedOptionIds: values.selectedOptionIds,
      });

    const isQuoteOnly = amountPesos == null || amountPesos <= 0;
    const shouldPay =
      !isQuoteOnly &&
      (Boolean(values.payNow) || values.requestType === "new_service");

    const descriptionWithQuote = computedQuote
      ? `${values.description.trim()}\n\n---\n${formatQuoteBreakdown(computedQuote)}`
      : values.description.trim();

    if (isSupabaseConfigured()) {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        toast.error("Please sign in again to submit a request.");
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

      const payload = {
        customer_id: customerId,
        title: values.title,
        description: descriptionWithQuote,
        request_type: values.requestType,
        service_name: values.serviceName,
        priority: values.priority,
        status: "submitted",
        payment_status: shouldPay ? "unpaid" : "not_required",
        amount_centavos:
          shouldPay && amountPesos != null ? pesosToCentavos(amountPesos) : null,
        quote_json: computedQuote
          ? {
              serviceSlug: computedQuote.serviceSlug,
              serviceName: computedQuote.serviceName,
              billingLabel: computedQuote.billingLabel,
              selectedOptionIds: computedQuote.selectedOptionIds,
              lines: computedQuote.lines,
              basePrice: computedQuote.basePrice,
              total: computedQuote.total,
            }
          : {},
      };

      let { data, error } = await supabase
        .from("service_requests")
        .insert(payload as never)
        .select("id, request_number")
        .maybeSingle();

      // Older DBs without quote_json still accept the request + amount.
      if (error?.message?.includes("quote_json")) {
        const withoutQuote = {
          customer_id: payload.customer_id,
          title: payload.title,
          description: payload.description,
          request_type: payload.request_type,
          service_name: payload.service_name,
          priority: payload.priority,
          status: payload.status,
          payment_status: payload.payment_status,
          amount_centavos: payload.amount_centavos,
        };
        const retry = await supabase
          .from("service_requests")
          .insert(withoutQuote as never)
          .select("id, request_number")
          .maybeSingle();
        data = retry.data;
        error = retry.error;
      }

      if (error) {
        toast.error("Could not submit request", { description: error.message });
        return;
      }

      const row = data as { id?: string; request_number?: string } | null;
      toast.success("Request submitted", {
        description: shouldPay
          ? `${row?.request_number ?? "Request"} created — total ${formatCurrency(amountPesos!)}. Redirecting to PayMongo…`
          : isQuoteOnly
            ? `${row?.request_number ?? "Request"} sent — our team will confirm pricing.`
            : `${row?.request_number ?? "Request"} was sent to our team.`,
      });

      if (shouldPay && row?.id) {
        await startCheckout(row.id);
        return;
      }

      router.push("/dashboard/requests");
      return;
    }

    await new Promise((resolve) => setTimeout(resolve, 400));
    toast.success("Request submitted", {
      description: shouldPay
        ? `Demo mode — computed total ${formatCurrency(amountPesos!)}. Connect PayMongo + Supabase for live checkout.`
        : isQuoteOnly
          ? `Demo quote request created for "${values.title}".`
          : `Demo request created for "${values.title}".`,
    });
    router.push("/dashboard/requests");
  };

  return (
    <Card>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="title">What do you need?</Label>
            <Input
              id="title"
              placeholder="e.g. Update homepage banner this week"
              aria-invalid={Boolean(errors.title)}
              {...register("title")}
            />
            {errors.title ? (
              <p className="text-xs text-destructive">{errors.title.message}</p>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="requestType">Request type</Label>
              <Select
                value={requestType}
                onValueChange={(value) => {
                  const next = value as ServiceRequestInput["requestType"];
                  setValue("requestType", next);
                  if (next === "new_service") setValue("payNow", true);
                }}
              >
                <SelectTrigger id="requestType">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {REQUEST_TYPES.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="serviceName">Related service</Label>
              <Select
                value={serviceName || undefined}
                onValueChange={(value) => {
                  setValue("serviceName", value, { shouldValidate: true });
                  if (!description || description.length < 5) {
                    setValue(
                      "title",
                      value === "Other / not sure" ? "Service request" : `${value} request`
                    );
                  }
                }}
              >
                <SelectTrigger id="serviceName">
                  <SelectValue placeholder="Select service" />
                </SelectTrigger>
                <SelectContent>
                  {services.map((service) => (
                    <SelectItem key={service.id} value={service.name}>
                      {service.name}
                    </SelectItem>
                  ))}
                  <SelectItem value="Other / not sure">Other / not sure</SelectItem>
                </SelectContent>
              </Select>
              {errors.serviceName ? (
                <p className="text-xs text-destructive">{errors.serviceName.message}</p>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col gap-1.5 sm:max-w-xs">
            <Label htmlFor="priority">Priority</Label>
            <Select
              value={priority}
              onValueChange={(value) =>
                setValue("priority", value as ServiceRequestInput["priority"])
              }
            >
              <SelectTrigger id="priority">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="description">Details</Label>
            <Textarea
              id="description"
              rows={5}
              placeholder="Describe your business goals, deadline, brand notes, or anything else we should know…"
              aria-invalid={Boolean(errors.description)}
              {...register("description")}
            />
            {errors.description ? (
              <p className="text-xs text-destructive">{errors.description.message}</p>
            ) : null}
          </div>

          {showConfigurator && configurator ? (
            <ServiceConfigurator
              serviceName={serviceName}
              selectedOptionIds={selectedOptionIds}
              onChange={(nextIds) =>
                setValue("selectedOptionIds", nextIds, { shouldValidate: true })
              }
            />
          ) : null}

          <div className="rounded-md border border-border p-4">
            {estimate != null && estimate > 0 ? (
              <div className="flex flex-col gap-3">
                <label className="flex items-start gap-3">
                  <Checkbox
                    checked={payNow || requestType === "new_service"}
                    disabled={requestType === "new_service"}
                    onCheckedChange={(checked) => setValue("payNow", Boolean(checked))}
                  />
                  <span className="flex flex-col gap-1">
                    <span className="text-sm font-medium text-foreground">
                      Pay with PayMongo after submitting
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Checkout uses the computed total from your selected needs
                      {quote
                        ? quote.billingLabel === "mo"
                          ? " (monthly)."
                          : " (project estimate)."
                        : "."}
                    </span>
                  </span>
                </label>
                <div className="flex items-center justify-between rounded-lg bg-muted/60 px-3 py-2.5">
                  <span className="text-sm text-muted-foreground">Amount to pay</span>
                  <span className="text-lg font-bold text-foreground">
                    {formatCurrency(estimate)}
                    {quote?.billingLabel === "mo" ? (
                      <span className="text-sm font-normal text-muted-foreground">
                        /mo
                      </span>
                    ) : null}
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Select a service and configure your needs to see the PayMongo total.
              </p>
            )}
          </div>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/dashboard/requests")}
            >
              Cancel
            </Button>
            <Button type="submit" loading={isSubmitting}>
              {payNow || requestType === "new_service"
                ? estimate
                  ? `Submit & pay ${formatCurrency(estimate)}`
                  : "Submit & pay"
                : "Submit request"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
