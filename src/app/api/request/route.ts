import { NextResponse } from "next/server";

import { vehicleRequestSchema } from "@/lib/validations/vehicle-request";

// In-memory request-rate tracker per IP. Fine for a single-instance dev/demo
// deployment; swap for a shared store (Upstash/Redis) once this runs on
// multiple serverless instances.
const requestLog = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;

function isRateLimited(ip: string) {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return timestamps.length > RATE_LIMIT_MAX;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { success: false, message: "Too many requests. Please try again shortly." },
      { status: 429 }
    );
  }

  const formData = await request.formData();

  // Honeypot: bots fill every field, real users never see this one.
  if (formData.get("company")) {
    return NextResponse.json({ success: true });
  }

  const payload = {
    name: formData.get("name"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    brand: formData.get("brand"),
    model: formData.get("model"),
    year: formData.get("year"),
    budget: formData.get("budget"),
    location: formData.get("location"),
    condition: formData.get("condition"),
    notes: formData.get("notes") ?? "",
  };

  const parsed = vehicleRequestSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      { success: false, message: "Invalid request data.", errors: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const referenceImage = formData.get("referenceImage");
  const hasReferenceImage = referenceImage instanceof File && referenceImage.size > 0;

  // TODO(integration): persist to a database/CRM (e.g. Prisma + Postgres,
  // HubSpot, or a Google Sheet) and upload `referenceImage` to blob storage.
  // For now we log the validated lead so the flow is demonstrably wired end
  // to end.
  console.log("[vehicle-request]", {
    ...parsed.data,
    referenceImage: hasReferenceImage ? referenceImage.name : null,
  });

  return NextResponse.json({ success: true });
}
