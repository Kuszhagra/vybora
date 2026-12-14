import { describe, expect, it } from "vitest";

import { enquirySchema } from "@/lib/enquiry.schema";

const base = {
  interest: "Brand partnership",
  name: "Asha",
  email: "asha@example.com",
  organisation: "",
  projectType: "",
  message: "",
  trap: "",
};

describe("enquiry form rules", () => {
  it("accepts an enquiry with interest, name and email only", () => {
    expect(enquirySchema.safeParse(base).success).toBe(true);
  });

  it("rejects an enquiry without a chosen interest", () => {
    expect(enquirySchema.safeParse({ ...base, interest: "" }).success).toBe(false);
  });

  it("rejects an invalid email address", () => {
    expect(enquirySchema.safeParse({ ...base, email: "not-an-email" }).success).toBe(false);
  });
});
