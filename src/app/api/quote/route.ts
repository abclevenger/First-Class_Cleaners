import { NextResponse } from "next/server";
import {
  MAX_PROPERTY_PHOTOS,
  validatePropertyPhoto,
} from "@/lib/propertyPhotoUpload";
import type {
  CommercialQuotePayload,
  QuotePropertyImageMeta,
  QuoteRequestPayload,
} from "@/types/quote";

export const runtime = "nodejs";

function isResidentialPayload(body: unknown): body is QuoteRequestPayload {
  if (!body || typeof body !== "object") return false;
  const b = body as QuoteRequestPayload;
  return b.source === "website_quote_form" && !!b.formData && !!b.estimate;
}

function isCommercialPayload(body: unknown): body is CommercialQuotePayload {
  if (!body || typeof body !== "object") return false;
  const b = body as CommercialQuotePayload;
  return b.source === "website_commercial_form" && !!b.formData;
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";

  try {
    /* ── Multipart (residential with photos) ── */
    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      const raw = form.get("payload");
      if (typeof raw !== "string") {
        return NextResponse.json(
          { ok: false, message: "Missing quote payload." },
          { status: 400 },
        );
      }

      let payload: QuoteRequestPayload;
      try {
        payload = JSON.parse(raw) as QuoteRequestPayload;
      } catch {
        return NextResponse.json(
          { ok: false, message: "Invalid quote payload JSON." },
          { status: 400 },
        );
      }

      if (!isResidentialPayload(payload)) {
        return NextResponse.json(
          { ok: false, message: "Invalid quote payload shape." },
          { status: 400 },
        );
      }

      const files = form
        .getAll("images")
        .filter((entry): entry is File => entry instanceof File);

      if (files.length > MAX_PROPERTY_PHOTOS) {
        return NextResponse.json(
          { ok: false, message: `Too many images (max ${MAX_PROPERTY_PHOTOS}).` },
          { status: 400 },
        );
      }

      const propertyImages: QuotePropertyImageMeta[] = [];
      for (const file of files) {
        const err = validatePropertyPhoto(file);
        if (err) {
          return NextResponse.json({ ok: false, message: err }, { status: 400 });
        }
        propertyImages.push({
          name: file.name,
          size: file.size,
          type: file.type || "application/octet-stream",
        });
      }

      // TODO: Upload file buffers to S3 / Vercel Blob / GoHighLevel attachment API

      return NextResponse.json({
        ok: true,
        message: "Quote request received.",
        receivedAt: new Date().toISOString(),
        imageCount: propertyImages.length,
        lead: {
          name: payload.formData?.name ?? "",
          email: payload.formData?.email ?? "",
          phone: payload.formData?.phone ?? "",
        },
      });
    }

    /* ── JSON payloads (residential or commercial) ── */
    const body = await request.json();

    if (isCommercialPayload(body)) {
      // TODO: Forward to CRM (GoHighLevel, webhook, etc.)
      return NextResponse.json({
        ok: true,
        message: "Commercial quote request received.",
        receivedAt: new Date().toISOString(),
        lead: {
          name: body.formData?.name ?? "",
          email: body.formData?.email ?? "",
          phone: body.formData?.phone ?? "",
          propertyType: "commercial",
          spaceType: body.formData?.spaceType ?? "",
          sqft: body.formData?.sqft ?? "",
          frequency: body.formData?.frequency ?? "",
          cleaningTime: body.formData?.cleaningTime ?? "",
          scope: body.formData?.scope ?? [],
          condition: body.formData?.condition ?? "",
          location: body.formData?.location ?? "",
        },
      });
    }

    if (isResidentialPayload(body)) {
      return NextResponse.json({
        ok: true,
        message: "Quote request received.",
        receivedAt: new Date().toISOString(),
        imageCount: 0,
        lead: {
          name: body.formData?.name ?? "",
          email: body.formData?.email ?? "",
          phone: body.formData?.phone ?? "",
        },
      });
    }

    return NextResponse.json(
      { ok: false, message: "Invalid quote request payload." },
      { status: 400 },
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid quote request." },
      { status: 400 },
    );
  }
}
