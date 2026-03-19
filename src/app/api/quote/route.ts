import { NextResponse } from "next/server";
import type { QuoteRequestPayload } from "@/types/quote";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as QuoteRequestPayload;

    // Placeholder for CRM integration (GoHighLevel, webhook, email automation, etc.)
    // Keep this response stable for frontend success handling.
    return NextResponse.json({
      ok: true,
      message: "Quote request received.",
      receivedAt: new Date().toISOString(),
      lead: {
        name: body.formData?.name ?? "",
        email: body.formData?.email ?? "",
        phone: body.formData?.phone ?? "",
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid quote request payload." },
      { status: 400 },
    );
  }
}
