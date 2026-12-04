import { timingSafeEqual, createHmac } from "crypto";
import { addSubscriberToList } from "@/lib/ravmesser";

type TallyField = {
  key: string;
  label: string;
  type: string;
  value: unknown;
};

type TallyWebhookPayload = {
  eventId: string;
  eventType: string;
  createdAt: string;
  data: {
    responseId: string;
    submissionId: string;
    fields: TallyField[];
  };
};

function verifySignature(rawBody: string, signature: string | null, secret: string): boolean {
  if (!signature) return false;
  const expected = createHmac("sha256", secret).update(rawBody).digest("base64");
  const expectedBuf = Buffer.from(expected);
  const signatureBuf = Buffer.from(signature);
  if (expectedBuf.length !== signatureBuf.length) return false;
  return timingSafeEqual(expectedBuf, signatureBuf);
}

function fieldValueToString(value: unknown): string {
  if (Array.isArray(value)) return value.join(", ");
  if (value === null || value === undefined) return "";
  return String(value);
}

function matchField(fields: TallyField[], keywords: string[]): string {
  const match = fields.find((field) =>
    keywords.some((keyword) => field.label?.includes(keyword))
  );
  return match ? fieldValueToString(match.value) : "";
}

export async function POST(request: Request) {
  const rawBody = await request.text();

  const signingSecret = process.env.TALLY_SIGNING_SECRET;
  if (signingSecret) {
    const signature = request.headers.get("tally-signature");
    if (!verifySignature(rawBody, signature, signingSecret)) {
      return Response.json({ error: "Invalid signature" }, { status: 401 });
    }
  }

  let payload: TallyWebhookPayload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (payload.eventType !== "FORM_RESPONSE" || !payload.data?.fields) {
    return Response.json({ error: "Unsupported payload" }, { status: 400 });
  }

  const fields = payload.data.fields;
  const lead = {
    name: matchField(fields, ["שם"]),
    phone: matchField(fields, ["טלפון"]),
    email: matchField(fields, ["אימייל", "מייל"]),
    message: matchField(fields, ["הודעה", "הערה"]),
    submissionId: payload.data.submissionId,
    receivedAt: new Date().toISOString(),
  };

  console.log("[tally-webhook] new contact-form lead:", lead);

  const interestedListId = process.env.RAVMESSER_LIST_ID_INTERESTED;
  if (!interestedListId) {
    console.error("[tally-webhook] RAVMESSER_LIST_ID_INTERESTED is not configured");
    return Response.json({ ok: true, ravMesser: "not configured" });
  }

  try {
    await addSubscriberToList(lead, interestedListId);
  } catch (error) {
    console.error("[tally-webhook] failed to add lead to Rav-Messer:", error);
    return Response.json(
      { error: "Failed to reach Rav-Messer", detail: error instanceof Error ? error.message : String(error) },
      { status: 502 }
    );
  }

  return Response.json({ ok: true });
}
