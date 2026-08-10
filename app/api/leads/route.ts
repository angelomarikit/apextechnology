import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { contactSchema } from "@/lib/validations/contact";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the form for errors and try again.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 422 }
    );
  }

  const {
    fullName,
    email,
    phone,
    businessName,
    serviceInterest,
    budgetRange,
    preferredContact,
    message,
  } = parsed.data;

  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return NextResponse.json(
      {
        success: true,
        mode: "demo",
        message:
          "Inquiry received in demo mode. Connect Supabase to persist leads.",
      },
      { status: 201 }
    );
  }

  try {
    const supabase = await createClient();

    const { error } = await supabase.from("leads").insert({
      full_name: fullName,
      email,
      phone: phone || null,
      company_name: businessName,
      source: "website_contact_form",
      message: [
        `Service interest: ${serviceInterest}`,
        `Budget range: ${budgetRange}`,
        `Preferred contact method: ${preferredContact}`,
        "",
        message,
      ].join("\n"),
      status: "new",
    } as never);

    if (error) {
      console.error("Failed to create lead:", error.message);
      return NextResponse.json(
        { error: "We couldn't submit your request. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Unexpected error creating lead:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again shortly." },
      { status: 500 }
    );
  }
}
