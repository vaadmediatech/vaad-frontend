export type CustomerStatus =
  "ACTIVE" | "DEACTIVATED" | "AWAITING_EMAIL_VERIFICATION"

export type ChartPeriod = "week" | "month" | "year"
export type CustomerPeriod = ChartPeriod

export type PartnerStatus =
  "ACTIVE" | "PENDING" | "INCOMPLETE" | "DECLINED" | "SUSPENDED"

export type TransactionStatus = "PAID" | "PENDING" | "FAILED"

export type TransactionMethod =
  "CARD" | "BANK_TRANSFER" | "BANK" | "USSD" | "MOBILE_MONEY" | "QR" | "OTHER"

export type ExpensePaymentMethod =
  "BANK_TRANSFER" | "CASH" | "CARD" | "CHEQUE" | "POS" | "OTHER"

export type BookingPeriod = ChartPeriod
