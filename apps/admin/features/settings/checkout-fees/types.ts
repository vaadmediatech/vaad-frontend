export type CheckoutFeeType = "percentage" | "fixed"
export type CheckoutFeePayer = "customer" | "platform"

export type CheckoutFeeSettings = {
  enabled: boolean
  feeType: CheckoutFeeType
  feeValue: number
  payer: CheckoutFeePayer
  maximumFee: number | null
}

export type UpdateCheckoutFeeSettings =
  | { enabled: false }
  | ({ enabled: true } & Omit<CheckoutFeeSettings, "enabled">)
