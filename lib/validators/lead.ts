import { z } from "zod";

export const LeadSchema = z.object({
  email: z.string().email("Email chưa đúng format"),
  name: z.string().max(80).optional().nullable(),
  // Honeypot — must be absent or empty string; bots fill it
  website: z.literal("").optional(),
});

export type LeadInput = z.infer<typeof LeadSchema>;
