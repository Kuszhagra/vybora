import { CONTACT } from "@/lib/content";
import type { EnquiryInput } from "@/lib/enquiry.schema";

export const ENQUIRY_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT.email}`;

export async function submitEnquiry(data: EnquiryInput): Promise<{ ok: boolean }> {
  // A person leaves this hidden field empty. Bots get no email and nothing is stored.
  if (data.trap) return { ok: true };

  const payload = new FormData();
  payload.append("interest", data.interest);
  payload.append("name", data.name);
  payload.append("email", data.email);
  payload.append("organisation", data.organisation);
  payload.append("projectType", data.projectType);
  payload.append("message", data.message);
  payload.append("_subject", `New VYBORA website enquiry from ${data.name}`);
  payload.append("_template", "table");
  payload.append("_captcha", "false");
  payload.append("_replyto", data.email);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20_000);
  try {
    const response = await fetch(ENQUIRY_ENDPOINT, {
      method: "POST",
      body: payload,
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    if (!response.ok) return { ok: false };

    const result: unknown = await response.json();
    if (typeof result !== "object" || result === null || !("success" in result)) {
      return { ok: false };
    }
    return { ok: result.success === true || result.success === "true" };
  } catch {
    return { ok: false };
  } finally {
    clearTimeout(timeout);
  }
}
