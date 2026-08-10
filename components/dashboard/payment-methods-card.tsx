"use client";

import * as React from "react";
import { CreditCard, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatCurrency } from "@/lib/utilities/format";

type SavedMethod = {
  id: string;
  paymongo_payment_method_id: string;
  type: string;
  brand: string | null;
  last4: string | null;
  exp_month: number | null;
  exp_year: number | null;
  is_default?: boolean;
};

export function PaymentMethodsCard() {
  const [methods, setMethods] = React.useState<SavedMethod[]>([]);
  const [configured, setConfigured] = React.useState(true);
  const [loading, setLoading] = React.useState(true);
  const [adding, setAdding] = React.useState(false);
  const [showForm, setShowForm] = React.useState(false);
  const [cardNumber, setCardNumber] = React.useState("");
  const [expMonth, setExpMonth] = React.useState("");
  const [expYear, setExpYear] = React.useState("");
  const [cvc, setCvc] = React.useState("");
  const [name, setName] = React.useState("");

  const loadMethods = React.useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/payments/methods");
      const data = (await response.json()) as {
        methods?: SavedMethod[];
        configured?: boolean;
        error?: string;
      };
      setConfigured(data.configured !== false);
      setMethods(data.methods ?? []);
    } catch {
      toast.error("Could not load payment methods");
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    void loadMethods();
  }, [loadMethods]);

  const handleRemove = async (paymentMethodId: string) => {
    const response = await fetch("/api/payments/methods", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paymentMethodId }),
    });
    if (!response.ok) {
      const data = (await response.json()) as { error?: string };
      toast.error("Could not remove card", { description: data.error });
      return;
    }
    toast.success("Payment method removed");
    void loadMethods();
  };

  const handleAddCard = async (event: React.FormEvent) => {
    event.preventDefault();
    setAdding(true);

    try {
      const setupResponse = await fetch("/api/payments/methods/setup", {
        method: "POST",
      });
      const setup = (await setupResponse.json()) as {
        publicKey?: string;
        paymentIntentId?: string;
        clientKey?: string;
        amountCentavos?: number;
        returnUrl?: string;
        error?: string;
      };

      if (!setupResponse.ok || !setup.publicKey || !setup.paymentIntentId || !setup.clientKey) {
        toast.error("Could not start card setup", { description: setup.error });
        return;
      }

      const pmResponse = await fetch("https://api.paymongo.com/v1/payment_methods", {
        method: "POST",
        headers: {
          Authorization: `Basic ${btoa(`${setup.publicKey}:`)}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          data: {
            attributes: {
              type: "card",
              details: {
                card_number: cardNumber.replace(/\s+/g, ""),
                exp_month: Number(expMonth),
                exp_year: Number(expYear),
                cvc,
              },
              billing: {
                name: name || "Cardholder",
              },
            },
          },
        }),
      });

      const pmJson = (await pmResponse.json()) as {
        data?: { id?: string };
        errors?: { detail?: string }[];
      };

      if (!pmResponse.ok || !pmJson.data?.id) {
        toast.error("Card was declined or invalid", {
          description: pmJson.errors?.[0]?.detail,
        });
        return;
      }

      const attachResponse = await fetch(
        `https://api.paymongo.com/v1/payment_intents/${setup.paymentIntentId}/attach`,
        {
          method: "POST",
          headers: {
            Authorization: `Basic ${btoa(`${setup.publicKey}:`)}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            data: {
              attributes: {
                payment_method: pmJson.data.id,
                client_key: setup.clientKey,
                return_url: setup.returnUrl,
              },
            },
          }),
        }
      );

      const attachJson = (await attachResponse.json()) as {
        data?: {
          attributes?: {
            status?: string;
            next_action?: { redirect?: { url?: string } };
          };
        };
        errors?: { detail?: string }[];
      };

      if (!attachResponse.ok) {
        toast.error("Could not verify card", {
          description: attachJson.errors?.[0]?.detail,
        });
        return;
      }

      const redirectUrl = attachJson.data?.attributes?.next_action?.redirect?.url;
      if (redirectUrl) {
        window.location.href = redirectUrl;
        return;
      }

      const status = attachJson.data?.attributes?.status;
      if (status === "succeeded" || status === "processing" || status === "awaiting_payment_method") {
        toast.success("Card saved", {
          description: `A ${formatCurrency((setup.amountCentavos ?? 2000) / 100)} verification charge may appear on your statement.`,
        });
        setShowForm(false);
        setCardNumber("");
        setExpMonth("");
        setExpYear("");
        setCvc("");
        setName("");
        void loadMethods();
        return;
      }

      toast.success("Card verification submitted");
      void loadMethods();
    } catch (error) {
      toast.error("Could not add payment method", {
        description: error instanceof Error ? error.message : undefined,
      });
    } finally {
      setAdding(false);
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-3">
        <div>
          <CardTitle>Payment methods</CardTitle>
          <CardDescription>
            Save a card with PayMongo for faster checkout on future requests.
          </CardDescription>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setShowForm((value) => !value)}
          disabled={!configured}
        >
          <Plus className="size-4" />
          Add card
        </Button>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {!configured ? (
          <p className="text-sm text-muted-foreground">
            PayMongo is not configured yet. Add your keys to enable saved cards.
          </p>
        ) : loading ? (
          <p className="text-sm text-muted-foreground">Loading payment methods…</p>
        ) : methods.length === 0 ? (
          <div className="flex items-start gap-3 rounded-md border border-dashed border-border p-4">
            <CreditCard className="mt-0.5 size-5 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium text-foreground">No cards saved</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Add a card to speed up checkout after service requests. A small ₱20
                verification charge is used by PayMongo to vault the card.
              </p>
            </div>
          </div>
        ) : (
          <ul className="flex flex-col gap-2">
            {methods.map((method) => (
              <li
                key={method.id}
                className="flex items-center justify-between gap-3 rounded-md border border-border px-3 py-2"
              >
                <div className="flex items-center gap-3">
                  <CreditCard className="size-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium capitalize text-foreground">
                      {method.brand || method.type} •••• {method.last4 || "••••"}
                    </p>
                    {method.exp_month && method.exp_year ? (
                      <p className="text-xs text-muted-foreground">
                        Expires {String(method.exp_month).padStart(2, "0")}/
                        {method.exp_year}
                      </p>
                    ) : null}
                  </div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Remove payment method"
                  onClick={() => void handleRemove(method.paymongo_payment_method_id)}
                >
                  <Trash2 className="size-4" />
                </Button>
              </li>
            ))}
          </ul>
        )}

        {showForm ? (
          <form onSubmit={handleAddCard} className="flex flex-col gap-3 rounded-md border border-border p-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="cardName">Name on card</Label>
              <Input
                id="cardName"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Juan Dela Cruz"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="cardNumber">Card number</Label>
              <Input
                id="cardNumber"
                value={cardNumber}
                onChange={(event) => setCardNumber(event.target.value)}
                placeholder="4343 4343 4343 4343"
                inputMode="numeric"
                required
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="expMonth">Month</Label>
                <Input
                  id="expMonth"
                  value={expMonth}
                  onChange={(event) => setExpMonth(event.target.value)}
                  placeholder="12"
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="expYear">Year</Label>
                <Input
                  id="expYear"
                  value={expYear}
                  onChange={(event) => setExpYear(event.target.value)}
                  placeholder="2028"
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="cvc">CVC</Label>
                <Input
                  id="cvc"
                  value={cvc}
                  onChange={(event) => setCvc(event.target.value)}
                  placeholder="123"
                  required
                />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Card details are sent directly to PayMongo. A ₱20 verification charge
              may appear while the card is saved.
            </p>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                Cancel
              </Button>
              <Button type="submit" loading={adding}>
                Save card
              </Button>
            </div>
          </form>
        ) : null}
      </CardContent>
      <CardFooter />
    </Card>
  );
}
