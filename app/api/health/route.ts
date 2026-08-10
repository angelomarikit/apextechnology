import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "apex-technology",
    timestamp: new Date().toISOString(),
  });
}
