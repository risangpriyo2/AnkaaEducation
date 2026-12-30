import { describeChoice, readInquiry, validateInquiry } from "@/lib/inquiry";

/** Forwards a valid inquiry to CONTACT_WEBHOOK_URL. Succeeds only if that service accepts it. */
export async function POST(request: Request) {
  const endpoint = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!endpoint) return Response.json({ error: "not_configured" }, { status: 503 });

  const inquiry = readInquiry(await request.json().catch(() => null));
  const errors = validateInquiry(inquiry);
  if (Object.keys(errors).length > 0)
    return Response.json({ error: "invalid", errors }, { status: 422 });

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...inquiry, choice: describeChoice(inquiry, "id") }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Contact service responded with ${response.status}`);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact form delivery failed:", error);
    return Response.json({ error: "delivery_failed" }, { status: 502 });
  }
}
