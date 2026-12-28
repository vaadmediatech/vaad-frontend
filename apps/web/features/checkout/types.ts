import type { Order } from "./schemas/checkout"

/** Saved orders response returned for the current customer. */
export type SavedOrdersResponse = {
  orders: Order[]
}

/** Optional Paystack return destinations for the page that starts payment. */
export type PaymentReturnUrls = {
  redirectUrl?: string
  cancelUrl?: string
}
