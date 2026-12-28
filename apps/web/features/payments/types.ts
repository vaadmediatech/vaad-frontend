export type PaymentInvoice = {
  orderId: string
  invoiceNumber: string
  bookingReference: string
  brandName: string
  issuedAt: string
  dueAt: string | null
  paymentStatus: "AWAITING_PAYMENT" | "PAID" | "REFUNDED" | string
  canPay: boolean
  billTo: {
    name: string
    email: string
  }
  items: Array<{
    bookingId: string
    reference: string
    billboardId: string
    name: string
    mediaType: string
    location: string
    durationInMonths: number
    startDate: string
    endDate: string
    pricePerMonth: number
    amount: number
    status: string
  }>
  subtotal: number
  serviceFee: number
  vatRate: number
  vat: number
  total: number
  refundedAmount: number
}
