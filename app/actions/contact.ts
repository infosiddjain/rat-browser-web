"use server";

const ENDPOINT = "https://hub-form.vercel.app/api/f/PvWxqdUlQhQu";
const TOPICS = ["Feedback", "Bug report", "Feature idea", "Privacy request"];

export type ContactState =
  | { ok: true }
  | { ok: false; error: string; field?: "name" | "email" | "message" }
  | null;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function sendContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Bots fill every field, people never see this one.
  if (String(formData.get("company") ?? "").trim()) {
    return { ok: true };
  }

  const topicRaw = String(formData.get("topic") ?? "");
  const topic = TOPICS.includes(topicRaw) ? topicRaw : "Feedback";
  const name = String(formData.get("name") ?? "").trim().slice(0, 100);
  const email = String(formData.get("email") ?? "").trim().slice(0, 200);
  const message = String(formData.get("message") ?? "").trim().slice(0, 5000);

  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: "Please enter a valid email address.", field: "email" };
  }
  if (message.length < 10) {
    return { ok: false, error: "Please write at least 10 characters.", field: "message" };
  }

  const key = process.env.HUB_KEY;
  if (!key) {
    console.error("HUB_KEY is not set");
    return { ok: false, error: "The contact form is unavailable right now. Please email us instead." };
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({ topic, name, email, message }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    const data = (await res.json().catch(() => null)) as
      | { ok?: boolean; error?: string; field?: string }
      | null;
    if (res.ok && data?.ok) {
      return { ok: true };
    }
    const field =
      data?.field === "email" || data?.field === "message" || data?.field === "name"
        ? data.field
        : undefined;
    return {
      ok: false,
      error: data?.error || "Something went wrong. Please try again.",
      field,
    };
  } catch {
    return { ok: false, error: "Couldn't send your message. Check your connection and try again." };
  }
}
