"use client";

import * as React from "react";
import { AlertTriangle } from "lucide-react";
import { toast } from "sonner";

import { PageHeader } from "@/components/shared/page-header";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";

const ADMIN_ALERTS = [
  { id: "new_leads", label: "New leads", description: "Alert the team when a new inbound lead arrives." },
  { id: "overdue_invoices", label: "Overdue invoices", description: "Notify billing when an invoice becomes overdue." },
  { id: "failed_payments", label: "Failed payments", description: "Notify billing on failed subscription charges." },
  { id: "pending_approvals", label: "Pending approvals", description: "Remind project managers of approvals awaiting customer sign-off." },
];

export function AdminSettingsForm() {
  const configured = isSupabaseConfigured();

  const [businessName, setBusinessName] = React.useState("Apex Technology");
  const [supportEmail, setSupportEmail] = React.useState("support@apextechnology.ph");
  const [savingBusiness, setSavingBusiness] = React.useState(false);

  const [alerts, setAlerts] = React.useState<Record<string, boolean>>({
    new_leads: true,
    overdue_invoices: true,
    failed_payments: true,
    pending_approvals: false,
  });

  const [maintenanceMode, setMaintenanceMode] = React.useState(false);

  const handleSaveBusiness = (event: React.FormEvent) => {
    event.preventDefault();
    setSavingBusiness(true);
    setTimeout(() => {
      setSavingBusiness(false);
      toast.success(configured ? "Business settings saved" : "Business settings saved (demo mode)");
    }, 400);
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Settings"
        description="Platform-wide configuration for Apex Technology."
      />

      {!configured ? (
        <Alert variant="warning">
          <AlertTriangle className="text-warning" />
          <AlertTitle>Supabase is not configured</AlertTitle>
          <AlertDescription>
            Settings are shown in demo mode. Connect Supabase to persist real
            configuration changes across the platform.
          </AlertDescription>
        </Alert>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>Business information</CardTitle>
          <CardDescription>Shown on invoices, emails, and the public site footer.</CardDescription>
        </CardHeader>
        <form onSubmit={handleSaveBusiness}>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="businessName">Business name</Label>
              <Input
                id="businessName"
                value={businessName}
                onChange={(event) => setBusinessName(event.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="supportEmail">Support email</Label>
              <Input
                id="supportEmail"
                type="email"
                value={supportEmail}
                onChange={(event) => setSupportEmail(event.target.value)}
              />
            </div>
          </CardContent>
          <CardFooter className="justify-end">
            <Button type="submit" loading={savingBusiness}>
              Save changes
            </Button>
          </CardFooter>
        </form>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Team alerts</CardTitle>
          <CardDescription>Internal notifications sent to the operations team.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {ADMIN_ALERTS.map((alert, index) => (
            <div key={alert.id}>
              {index > 0 ? <Separator className="mb-4" /> : null}
              <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium text-foreground">{alert.label}</span>
                  <span className="text-xs text-muted-foreground">{alert.description}</span>
                </div>
                <Switch
                  checked={alerts[alert.id]}
                  onCheckedChange={(checked) =>
                    setAlerts((current) => ({ ...current, [alert.id]: checked }))
                  }
                />
              </div>
            </div>
          ))}
        </CardContent>
        <CardFooter className="justify-end">
          <Button variant="outline" onClick={() => toast.success("Alert preferences saved")}>
            Save preferences
          </Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Maintenance mode</CardTitle>
          <CardDescription>
            Temporarily show a maintenance page to visitors while you perform updates.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-medium text-foreground">Enable maintenance mode</span>
              <span className="text-xs text-muted-foreground">
                Customers and visitors will see a maintenance notice instead of the site.
              </span>
            </div>
            <Switch
              checked={maintenanceMode}
              onCheckedChange={(checked) => {
                setMaintenanceMode(checked);
                toast.info(checked ? "Maintenance mode enabled (demo mode)" : "Maintenance mode disabled");
              }}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
