import type { Order } from "./schemas/checkout"

/** Saved orders response returned for the current customer. */
export type SavedOrdersResponse = {
  orders: Order[]
}
