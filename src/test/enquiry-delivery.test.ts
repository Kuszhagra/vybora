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
