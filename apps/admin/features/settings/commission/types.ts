import type { z } from "zod"

import type {
  bookingCommissionBaseSchema,
  commissionScopeSchema,
  commissionSettingsSchema,
  commissionTypeSchema,
  referralBaseSchema,
  referralTriggerSchema,
} from "./schemas/commission"

export type CommissionType = z.infer<typeof commissionTypeSchema>
export type BookingCommissionBase = z.infer<typeof bookingCommissionBaseSchema>
export type CommissionScope = z.infer<typeof commissionScopeSchema>
export type ReferralBase = z.infer<typeof referralBaseSchema>
export type ReferralTrigger = z.infer<typeof referralTriggerSchema>
export type CommissionSettings = z.infer<typeof commissionSettingsSchema>
export type BookingCommission = CommissionSettings["bookingCommission"]
export type ReferralReward = CommissionSettings["referralReward"]
export type CommissionOptions = CommissionSettings["options"]

export type BookingCommissionInput = Pick<
  BookingCommission,
  "commissionType" | "rate" | "calculatedOn" | "appliesTo"
> & { mediaPartnerIds?: string[] }
export type ReferralRewardInput = Partial<
  Pick<
    ReferralReward,
    "enabled" | "rewardType" | "rewardValue" | "calculatedOn" | "earnedOn"
  >
>
