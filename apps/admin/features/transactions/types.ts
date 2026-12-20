export type TransactionDetails = {
  transactionId: string
  reference: string
  paymentReference: string
  amount: number
  currency: string
  method: string | null
  status: string
  paidAt: string | null
  createdAt: string
  refundStatus: string | null
  refundedAmount: number
  customer: {
    id: string
    name: string | null
    email: string
    phoneNumber: string | null
  } | null
  order: {
    id: string
    reference: string
    bookingRef: string
    brandName: string
    paymentType: string
  } | null
  canRefund: boolean
  refundableAmount: number
  refunds: unknown[]
  bookings: {
    bookingId: string
    reference: string
    board: string | null
    location: string | null
    startDate: string | null
    amount: number | null
    bookingStatus: string
  }[]
}

export type TransactionStatus = "PAID" | "PENDING" | "FAILED"
export type TransactionMethod =
  "CARD" | "BANK_TRANSFER" | "BANK" | "USSD" | "MOBILE_MONEY" | "QR" | "OTHER"

export type TransactionRow = {
  transactionId: string
  reference: string
  paymentReference: string
  customer: { id: string; name: string | null; email: string } | null
  amount: number
  method: string | null
  status: TransactionStatus
  refundStatus: string | null
  refundedAmount: number
  date: string
  createdAt: string
}

export type TransactionFilters = {
  search?: string
  status?: TransactionStatus
  method?: TransactionMethod
  range?: "all" | "last7days" | "last30days"
  from?: string
  to?: string
}

export type TransactionParams = TransactionFilters & {
  page?: number
  limit?: number
}
export type TransactionStats = Record<
  "totalRevenue" | "successfulPayments" | "pendingPayments" | "failedPayments",
  import("@vaad/types").MetricComparison
>
