import { z } from "zod"

export const customerCancelBookingSchema = z
  .object({
    reason: z.enum([
      "CHANGED_PLANS",
      "TIMELINE_CHANGED",
      "LOCATION_NOT_NEEDED",
      "CUSTOM",
    ]),
    note: z.string().trim().max(500).optional(),
  })
  .superRefine(({ reason, note }, context) => {
    if (reason === "CUSTOM" && !note) {
      context.addIssue({
        code: "custom",
        path: ["note"],
        message: "Enter a reason for cancelling.",
      })
    }
  })

export const customerRenewalRequestSchema = z.object({
  durationInMonths: z.number().int().min(1).max(24),
})
