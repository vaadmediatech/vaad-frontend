import { formatCurrency } from "@vaad/lib"

import type {
  BookingCommissionValues,
  ReferralRewardValues,
} from "../schemas/commission"
import type { CommissionType } from "../types"

const exampleBookingAmount = 100_000

function commissionAmount(type: CommissionType, rate: number, base: number) {
  return Math.min(base, type === "PERCENTAGE" ? (base * rate) / 100 : rate)
}

export function getBookingCommissionPreview(values: BookingCommissionValues) {
  const commissionBase = exampleBookingAmount
  const platformCommission = commissionAmount(
    values.commissionType,
    values.rate,
    commissionBase
  )
  return {
    commissionBase,
    platformCommission,
    amountAfterCommission: commissionBase - platformCommission,
  }
}

export function getReferralRewardPreview(
  values: ReferralRewardValues,
  bookingCommission: number
) {
  const rewardBase =
    values.calculatedOn === "PLATFORM_COMMISSION"
      ? bookingCommission
      : exampleBookingAmount
  const referralReward = values.enabled
    ? commissionAmount(values.rewardType, values.rewardValue, rewardBase)
    : 0
  return { referralReward }
}

export function formatCommissionAmount(value: number) {
  return formatCurrency(value, { maximumFractionDigits: 0 })
}
