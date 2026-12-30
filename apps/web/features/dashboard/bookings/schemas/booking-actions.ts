import { z } from "zod"

export const customerCancellationReasonSchema = z.enum([
  "CHANGED_PLANS",
  "TIMELINE_CHANGED",
  "LOCATION_NOT_NEEDED",
  "CUSTOM",
])

export const customerCancelBookingSchema = z
  .object({
    reason: customerCancellationReasonSchema,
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

export type CustomerCancellationReason = z.infer<
  typeof customerCancellationReasonSchema
>
export type CustomerCancelBookingInput = z.infer<
  typeof customerCancelBookingSchema
>
export type CustomerRenewalRequest = z.infer<
  typeof customerRenewalRequestSchema
>
