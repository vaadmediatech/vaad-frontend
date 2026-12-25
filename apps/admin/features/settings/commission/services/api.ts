import { apiClient } from "@/lib/api"

import { commissionSettingsSchema } from "../schemas/commission"
import type {
  BookingCommissionInput,
  CommissionSettings,
  ReferralRewardInput,
} from "../types"
import { commissionEndpoints } from "./endpoints"

export async function getCommissionSettings() {
  const { data } = await apiClient.get<CommissionSettings>(
    commissionEndpoints.settings
  )
  return data
}

export async function updateBookingCommission(input: BookingCommissionInput) {
  const { data } = await apiClient.patch<unknown>(
    commissionEndpoints.booking,
    input
  )
  return commissionSettingsSchema.parse(data)
}

export async function updateReferralReward(input: ReferralRewardInput) {
  const { data } = await apiClient.patch<unknown>(
    commissionEndpoints.referral,
    input
  )
  return commissionSettingsSchema.parse(data)
}
