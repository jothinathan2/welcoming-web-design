import { z } from "zod";

export const prayerRequestSchema = z
  .object({
    name: z.string().trim().max(80, "Name must be 80 characters or fewer").optional(),
    message: z
      .string()
      .trim()
      .min(10, "Please write at least 10 characters")
      .max(1500, "Prayer requests must be 1,500 characters or fewer"),
    anonymous: z.boolean(),
    sharePublicly: z.boolean(),
  })
  .superRefine((values, context) => {
    if (!values.anonymous && !values.name) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["name"],
        message: "Enter your name or choose to post anonymously",
      });
    }
  });

export type PrayerRequestInput = z.infer<typeof prayerRequestSchema>;