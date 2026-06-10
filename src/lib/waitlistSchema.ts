import { z } from "zod";

export const waitlistSchema = z.object({
  email: z.string().email("Please enter a valid work email"),
  org: z.string().min(1, "Organisation name is required"),
  industry: z
    .enum(["legal", "financial-services", "healthcare", "government", "other"])
    .refine((v) => v !== undefined, { message: "Please select your industry" }),
});

export type WaitlistFormValues = z.infer<typeof waitlistSchema>;
