import { afterEach, describe, expect, it, vi } from "vitest";

import type { EnquiryInput } from "@/lib/enquiry.schema";

const enquiry: EnquiryInput = {
  interest: "Brand partnership",
  name: "Asha",
  email: "asha@example.com",
  organisation: "Example brand",
  projectType: "Influencer Marketing",
  message: "Campaign enquiry",
  trap: "",
};

function reply(success: boolean) {
  return new Response(JSON.stringify({ success }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("enquiry delivery", () => {
  it("rejects invalid details before contacting the email service", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const { submitEnquiry } = await import("@/lib/enquiry-delivery");
    for (const input of [null, { ...enquiry, email: "invalid" }, { ...enquiry, interest: "unknown" }, { ...enquiry, message: "a".repeat(3001) }]) {
      await expect(submitEnquiry(input)).resolves.toEqual({ ok: false });
    }
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("trims visitor details and keeps routing fields fixed", async () => {
    const fetchMock = vi.fn().mockResolvedValue(reply(true));
    vi.stubGlobal("fetch", fetchMock);
    const { submitEnquiry } = await import("@/lib/enquiry-delivery");
    await submitEnquiry({ ...enquiry, name: "  Asha  ", access_key: "attacker", subject: "override", to: "attacker@example.com" });
    const body = JSON.parse(fetchMock.mock.calls[0]?.[1]?.body as string);
    expect(body.name).toBe("Asha");
    expect(body.subject).toBe("New VYBORA website enquiry from Asha");
    expect(body.access_key).not.toBe("attacker");
    expect(body).not.toHaveProperty("to");
    expect(body).not.toHaveProperty("trap");
  });

  it("handles network failures without reporting delivery", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    const { submitEnquiry } = await import("@/lib/enquiry-delivery");
    await expect(submitEnquiry(enquiry)).resolves.toEqual({ ok: false });
  });

  it("handles unreadable provider responses without reporting delivery", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("not JSON", { status: 200 })));
    const { submitEnquiry } = await import("@/lib/enquiry-delivery");
    await expect(submitEnquiry(enquiry)).resolves.toEqual({ ok: false });
  });

  it("sends the enquiry to the email service with the visitor's details", async () => {
    const fetchMock = vi.fn().mockResolvedValue(reply(true));
    vi.stubGlobal("fetch", fetchMock);
    const { submitEnquiry, ENQUIRY_ENDPOINT, ENQUIRY_ACCESS_KEY } = await import("@/lib/enquiry-delivery");

    const result = await submitEnquiry(enquiry);
    if (!ENQUIRY_ACCESS_KEY) {
      // No key yet: nothing may be reported as sent.
      expect(result).toEqual({ ok: false });
      expect(fetchMock).not.toHaveBeenCalled();
      return;
    }
    expect(result).toEqual({ ok: true });
    expect(ENQUIRY_ENDPOINT).toBe("https://api.web3forms.com/submit");
    const body = JSON.parse(fetchMock.mock.calls[0]?.[1]?.body as string);
    expect(body.access_key).toBe(ENQUIRY_ACCESS_KEY);
    expect(body.email).toBe("asha@example.com");
    expect(body.message).toBe("Campaign enquiry");
  });

  it("does not report success when the email service rejects an enquiry", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(reply(false)));
    const { submitEnquiry } = await import("@/lib/enquiry-delivery");
    await expect(submitEnquiry(enquiry)).resolves.toEqual({ ok: false });
  });

  it("does not email enquiries caught by the bot trap", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const { submitEnquiry } = await import("@/lib/enquiry-delivery");
    await expect(submitEnquiry({ ...enquiry, trap: "bot-filled" })).resolves.toEqual({ ok: true });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
