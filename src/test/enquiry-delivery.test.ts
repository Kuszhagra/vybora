import { afterEach, describe, expect, it, vi } from "vitest";

import { ENQUIRY_ENDPOINT, submitEnquiry } from "@/lib/enquiry-delivery";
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

afterEach(() => vi.unstubAllGlobals());

describe("enquiry delivery", () => {
  it("emails the official VYBORA address through the existing FormSubmit service", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ success: "true" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(submitEnquiry(enquiry)).resolves.toEqual({ ok: true });
    expect(ENQUIRY_ENDPOINT).toBe("https://formsubmit.co/ajax/itsvybora@gmail.com");
    expect(fetchMock).toHaveBeenCalledWith(ENQUIRY_ENDPOINT, expect.objectContaining({ method: "POST" }));
    const body = fetchMock.mock.calls[0]?.[1]?.body as FormData;
    expect(body.get("email")).toBe("asha@example.com");
    expect(body.get("_replyto")).toBe("asha@example.com");
  });

  it("does not report success when the email service rejects an enquiry", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ success: "false" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    })));

    await expect(submitEnquiry(enquiry)).resolves.toEqual({ ok: false });
  });

  it("does not email enquiries caught by the bot trap", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    await expect(submitEnquiry({ ...enquiry, trap: "bot-filled" })).resolves.toEqual({ ok: true });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
