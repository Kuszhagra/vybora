import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { enquirySchema } from "./enquiry.schema";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => enquirySchema.parse(d))
  .handler(async ({ data }) => {
    const { interest, name, email, organisation, projectType, message, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("enquiries").insert({
      id,
      interest,
      name,
      email,
      organisation: organisation || null,
      project_type: projectType || null,
      message,
    });
    if (error) {
      console.error("enquiry insert failed", error.message);
      return { ok: false as const };
    }
    if (trap) return { ok: true as const }; // a bot: stored, not emailed

    await notifyOwner(
      {
        subject: "New VYBORA website enquiry",
        text: [
          `Interested as: ${interest}`,
          `Name: ${name}`,
          `Email: ${email}`,
          `Representing: ${organisation || "-"}`,
          `Project type: ${projectType || "-"}`,
          "",
          message || "(no message)",
        ].join("\n"),
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `enquiry-${id}` },
    );
    return { ok: true as const };
  });
