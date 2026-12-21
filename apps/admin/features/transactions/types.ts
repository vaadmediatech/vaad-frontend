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
  bookings: { bookingId: string; reference: string }[]
}
