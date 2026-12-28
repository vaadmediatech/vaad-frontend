export type TransactionStatus =
  "PAID" | "PENDING" | "FAILED" | "REFUNDED" | "PARTIALLY_REFUNDED"

export type CustomerTransaction = {
  transactionId: string
  reference: string
  paymentReference: string
  orderId: string
  bookingRef: string
  brandName: string
  board: {
    billboardId: string
    name: string
    kind: string
  } | null
  otherBoards: number
  date: string
  amount: number
  method: string | null
  status: TransactionStatus
  refundedAmount: number
}

export type CustomerTransactionStats = {
  totalPaid: number
  paidTransactions: number
  totalRefunded: number
  outstanding: number
  outstandingOrders: number
}

export type CustomerTransactionParams = {
  page: number
  limit: number
  search?: string
  status?: "PAID" | "PENDING" | "FAILED"
  from?: string
  to?: string
}
