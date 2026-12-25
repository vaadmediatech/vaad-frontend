import { z } from "zod"

export const commissionTypeSchema = z.enum(["PERCENTAGE", "FIXED"])
export const bookingCommissionBaseSchema = z.enum([
  "BOARD_BOOKING_AMOUNT",
  "AMOUNT_AFTER_DISCOUNTS",
])
export const commissionScopeSchema = z.enum([
  "ALL_BOOKINGS",
  "SELECTED_MEDIA_PARTNERS",
])
export const referralBaseSchema = z.enum([
  "ELIGIBLE_BOOKING_AMOUNT",
  "PLATFORM_COMMISSION",
])
export const referralTriggerSchema = z.enum([
  "FIRST_PAID_BOOKING",
  "EVERY_PAID_BOOKING",
])

const bookingCommissionResponseSchema = z.object({
  commissionType: commissionTypeSchema,
  rate: z.number(),
  calculatedOn: bookingCommissionBaseSchema,
  appliesTo: commissionScopeSchema,
  mediaPartnerIds: z.array(z.string()),
  mediaPartners: z
    .array(
      z.object({
        mediaPartnerId: z.string(),
        businessName: z.string(),
        partnerCode: z.string().nullable(),
        deleted: z.boolean(),
      })
    )
    .optional(),
  preview: z.object({
    exampleAmount: z.number(),
    commissionBase: z.number(),
    platformCommission: z.number(),
    amountAfterCommission: z.number(),
  }),
  updatedAt: z.string().optional(),
  updatedBy: z.string().optional(),
})
const referralRewardResponseSchema = z.object({
  enabled: z.boolean(),
  rewardType: commissionTypeSchema,
  rewardValue: z.number(),
  calculatedOn: referralBaseSchema,
  earnedOn: referralTriggerSchema,
  preview: z.object({ exampleAmount: z.number(), referralReward: z.number() }),
  updatedAt: z.string().optional(),
  updatedBy: z.string().optional(),
})
const commissionOptionsSchema = z.object({
  amountType: z.record(commissionTypeSchema, z.string()),
  feePayer: z.record(z.enum(["CUSTOMER", "PLATFORM"]), z.string()),
  commissionBase: z.record(bookingCommissionBaseSchema, z.string()),
  commissionScope: z.record(commissionScopeSchema, z.string()),
  referralBase: z.record(referralBaseSchema, z.string()),
  referralTrigger: z.record(referralTriggerSchema, z.string()),
})
export const commissionSettingsSchema = z.object({
  bookingCommission: bookingCommissionResponseSchema,
  referralReward: referralRewardResponseSchema,
  options: commissionOptionsSchema,
})

export const bookingCommissionSchema = z
  .object({
    commissionType: commissionTypeSchema,
    rate: z
      .number()
      .min(0, "Enter a value of zero or more.")
      .max(1_000_000_000),
    calculatedOn: bookingCommissionBaseSchema,
    appliesTo: commissionScopeSchema,
    mediaPartnerIds: z.array(z.string()).max(500),
  })
  .superRefine(
    ({ commissionType: type, rate, appliesTo, mediaPartnerIds }, ctx) => {
      if (type === "PERCENTAGE" && rate > 100) {
        ctx.addIssue({
          code: "custom",
          path: ["rate"],
          message: "Percentage cannot exceed 100.",
        })
      }
      if (
        appliesTo === "SELECTED_MEDIA_PARTNERS" &&
        mediaPartnerIds.length === 0
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["mediaPartnerIds"],
          message: "Select at least one media partner.",
        })
      }
    }
  )

export const referralRewardSchema = z
  .object({
    enabled: z.boolean(),
    rewardType: commissionTypeSchema,
    rewardValue: z
      .number()
      .min(0, "Enter a value of zero or more.")
      .max(1_000_000_000),
    calculatedOn: referralBaseSchema,
    earnedOn: referralTriggerSchema,
  })
  .superRefine(({ enabled, rewardType, rewardValue }, ctx) => {
    if (enabled && rewardType === "PERCENTAGE" && rewardValue > 100) {
      ctx.addIssue({
        code: "custom",
        path: ["rewardValue"],
        message: "Percentage cannot exceed 100.",
      })
    }
  })

export type BookingCommissionValues = z.infer<typeof bookingCommissionSchema>
export type ReferralRewardValues = z.infer<typeof referralRewardSchema>
export type CommissionSettingsValues = z.infer<typeof commissionSettingsSchema>
