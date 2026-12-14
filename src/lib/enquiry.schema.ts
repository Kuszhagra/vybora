import { z } from "zod";

export const INTERESTS = [
  "Brand partnership",
  "Creator application",
  "Campus representative",
  "College / university",
] as const;

export const PROJECT_TYPES = [
  "College & University Event",
  "Brand Activation",
  "Influencer Marketing",
  "Experiential Marketing",
  "Marketing Campaign",
  "Corporate Event",
  "Brand Collaboration",
  "Other",
] as const;

export const enquirySchema = z.object({
  interest: z.enum(INTERESTS),
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  organisation: z.string().trim().max(150),
  projectType: z.union([z.enum(PROJECT_TYPES), z.literal("")]),
  message: z.string().trim().max(3000),
  // Hidden field a person leaves empty; bots fill it.
  trap: z.string().max(200),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
