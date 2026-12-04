const AUTH_URL = "https://graph.responder.live/v2/oauth/token";
const SUBSCRIBERS_URL = "https://graph.responder.live/v2/subscribers";

export type RavMesserLead = {
  name: string;
  phone: string;
  email: string;
};

async function getAccessToken(): Promise<string> {
  const clientId = process.env.RAVMESSER_CLIENT_ID;
  const clientSecret = process.env.RAVMESSER_CLIENT_SECRET;
  const userToken = process.env.RAVMESSER_USER_TOKEN;
  if (!clientId || !clientSecret || !userToken) {
    throw new Error("Rav-Messer credentials are not configured");
  }

  const res = await fetch(AUTH_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      grant_type: "client_credentials",
      scope: "*",
      client_id: Number(clientId),
      client_secret: clientSecret,
      user_token: userToken,
    }),
  });
  if (!res.ok) {
    throw new Error(`Rav-Messer auth failed: ${res.status} ${await res.text()}`);
  }

  const data = await res.json();
  const token = data.token ?? data.access_token;
  if (!token) {
    throw new Error("Rav-Messer auth response did not include a token");
  }
  return token;
}

/** Adds a lead as a subscriber to the given Rav-Messer list (creates or updates by email). */
export async function addSubscriberToList(lead: RavMesserLead, listId: string): Promise<void> {
  if (!lead.email) {
    throw new Error("Rav-Messer requires an email to add a subscriber");
  }

  const token = await getAccessToken();
  const res = await fetch(SUBSCRIBERS_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      email: lead.email,
      phone: lead.phone || undefined,
      name: lead.name || undefined,
      list_ids: [Number(listId)],
      override: true,
    }),
  });
  if (!res.ok) {
    throw new Error(`Rav-Messer addSubscriber failed: ${res.status} ${await res.text()}`);
  }
}
