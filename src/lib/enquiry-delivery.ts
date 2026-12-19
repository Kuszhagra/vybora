import { enquirySchema } from "@/lib/enquiry.schema";

export const ENQUIRY_ENDPOINT = "https://api.web3forms.com/submit";

// Web3Forms access key for the official inbox. It is a public key, safe in browser code.
export const ENQUIRY_ACCESS_KEY = "9c4fa949-439e-4fe7-bd24-18a10b31f20c";

export async function submitEnquiry(input: unknown): Promise<{ ok: boolean }> {
  // Recheck at the delivery boundary, even if a caller bypasses the form.
  const parsed = enquirySchema.safeParse(input);
  if (!parsed.success) return { ok: false };
  const data = parsed.data;
  // A person leaves this hidden field empty. Bots get no email.
  if (data.trap) return { ok: true };
  if (!ENQUIRY_ACCESS_KEY) return { ok: false };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20_000);
  try {
    const response = await fetch(ENQUIRY_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: ENQUIRY_ACCESS_KEY,
        subject: `New VYBORA website enquiry from ${data.name}`,
        from_name: "VYBORA website",
        name: data.name,
        email: data.email,
        interest: data.interest,
        organisation: data.organisation,
        projectType: data.projectType,
        message: data.message,
      }),
      signal: controller.signal,
    });
    if (!response.ok) return { ok: false };

    const result: unknown = await response.json();
    return {
      ok: typeof result === "object" && result !== null && "success" in result && result.success === true,
    };
  } catch {
    return { ok: false };
  } finally {
    clearTimeout(timeout);
  }
}
