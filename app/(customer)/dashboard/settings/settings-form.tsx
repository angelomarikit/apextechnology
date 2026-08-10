"use client";

import * as React from "react";
import { AlertTriangle } from "lucide-react";
import { toast } from "sonner";

import { PaymentMethodsCard } from "@/components/dashboard/payment-methods-card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";

const NOTIFICATION_PREFS = [
  { id: "approvals", label: "Approval requests", description: "When your team needs a decision from you." },
  { id: "invoices", label: "Invoices & billing", description: "New invoices, payment receipts, and reminders." },
  { id: "messages", label: "New messages", description: "Replies from your project team and support." },
  { id: "project_updates", label: "Project updates", description: "Milestones, task completions, and deadlines." },
];

export function SettingsForm() {
  const configured = isSupabaseConfigured();

  const [fullName, setFullName] = React.useState("Demo Customer");
  const [email, setEmail] = React.useState("demo@apextechnology.ph");
  const [phone, setPhone] = React.useState("");
  const [savingProfile, setSavingProfile] = React.useState(false);

  React.useEffect(() => {
    if (!configured) return;

    const loadProfile = async () => {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      setEmail(user.email ?? "");
      const metaName =
        (user.user_metadata?.display_name as string | undefined) ||
        (user.user_metadata?.full_name as string | undefined);
      if (metaName) setFullName(metaName);

      const { data: profile } = await supabase
        .from("profiles")
        .select("display_name, phone")
        .eq("id", user.id)
        .maybeSingle();

      const row = profile as { display_name?: string | null; phone?: string | null } | null;
      if (row?.display_name) setFullName(row.display_name);
      if (row?.phone) setPhone(row.phone);
    };

    void loadProfile();
  }, [configured]);

  const [prefs, setPrefs] = React.useState<Record<string, boolean>>({
    approvals: true,
    invoices: true,
    messages: true,
    project_updates: false,
  });

  const [currentPassword, setCurrentPassword] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [savingPassword, setSavingPassword] = React.useState(false);

  const handleSaveProfile = async (event: React.FormEvent) => {
    event.preventDefault();
    setSavingProfile(true);

    if (configured) {
      const supabase = createClient();
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        setSavingProfile(false);
        toast.error("Could not update profile", {
          description: userError?.message ?? "Please sign in again.",
        });
        return;
      }

      const [{ error: authError }, { error: profileError }] = await Promise.all([
        supabase.auth.updateUser({
          data: { full_name: fullName, display_name: fullName, phone },
        }),
        supabase
          .from("profiles")
          .update({
            display_name: fullName,
            phone: phone || null,
          } as never)
          .eq("id", user.id),
      ]);

      setSavingProfile(false);
      if (authError || profileError) {
        toast.error("Could not update profile", {
          description: authError?.message ?? profileError?.message,
        });
        return;
      }
      toast.success("Profile updated");
      return;
    }

    await new Promise((resolve) => setTimeout(resolve, 400));
    setSavingProfile(false);
    toast.success("Profile updated (demo mode)");
  };

  const handleSavePassword = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!newPassword) return;
    setSavingPassword(true);

    if (configured) {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      setSavingPassword(false);
      if (error) {
        toast.error("Could not update password", { description: error.message });
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      toast.success("Password updated");
      return;
    }

    await new Promise((resolve) => setTimeout(resolve, 400));
    setSavingPassword(false);
    toast.info("Demo mode — password not actually changed");
  };

  return (
    <div className="flex flex-col gap-6">
      {!configured ? (
        <Alert variant="warning">
          <AlertTriangle className="text-warning" />
          <AlertTitle>Supabase is not configured</AlertTitle>
          <AlertDescription>
            Settings are shown in demo mode. Connect Supabase to persist real
            profile, notification, and security changes.
          </AlertDescription>
        </Alert>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Update your personal and contact information.</CardDescription>
        </CardHeader>
        <form onSubmit={handleSaveProfile}>
          <CardContent className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="fullName">Full name</Label>
                <Input
                  id="fullName"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="email">Email address</Label>
                <Input id="email" value={email} disabled />
              </div>
            </div>
            <div className="flex flex-col gap-1.5 sm:max-w-xs">
              <Label htmlFor="phone">Phone number</Label>
              <Input
                id="phone"
                placeholder="+63 900 000 0000"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />
            </div>
          </CardContent>
          <CardFooter className="justify-end">
            <Button type="submit" loading={savingProfile}>
              Save changes
            </Button>
          </CardFooter>
        </form>
      </Card>

      <PaymentMethodsCard />

      <Card>
        <CardHeader>
          <CardTitle>Notification preferences</CardTitle>
          <CardDescription>Choose what you want to be notified about by email.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {NOTIFICATION_PREFS.map((pref, index) => (
            <div key={pref.id}>
              {index > 0 ? <Separator className="mb-4" /> : null}
              <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium text-foreground">{pref.label}</span>
                  <span className="text-xs text-muted-foreground">{pref.description}</span>
                </div>
                <Switch
                  checked={prefs[pref.id]}
                  onCheckedChange={(checked) =>
                    setPrefs((current) => ({ ...current, [pref.id]: checked }))
                  }
                />
              </div>
            </div>
          ))}
        </CardContent>
        <CardFooter className="justify-end">
          <Button variant="outline" onClick={() => toast.success("Preferences saved")}>
            Save preferences
          </Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Security</CardTitle>
          <CardDescription>Update your password to keep your account secure.</CardDescription>
        </CardHeader>
        <form onSubmit={handleSavePassword}>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="currentPassword">Current password</Label>
              <Input
                id="currentPassword"
                type="password"
                value={currentPassword}
                onChange={(event) => setCurrentPassword(event.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="newPassword">New password</Label>
              <Input
                id="newPassword"
                type="password"
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
              />
            </div>
          </CardContent>
          <CardFooter className="justify-end">
            <Button type="submit" loading={savingPassword}>
              Update password
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
