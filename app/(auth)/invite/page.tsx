import { Suspense } from "react";
import type { Metadata } from "next";

import { InviteForm } from "./invite-form";

export const metadata: Metadata = {
  title: "Accept Invitation",
};

export default function InvitePage() {
  return (
    <Suspense fallback={null}>
      <InviteForm />
    </Suspense>
  );
}
