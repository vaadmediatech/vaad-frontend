"use client"

import {
  createParser,
  createSerializer,
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
  useQueryStates,
} from "nuqs"

import { formatBookingDate, parseBookingDate } from "@/components/booking/date"

import { type OrderItem, orderItemSchema } from "../schemas/checkout"

export type CheckoutIntent =
  | { mode: "cart" }
  | { mode: "direct"; item: OrderItem }
  | { mode: "invalid-direct" }

const bookingDateParser = createParser({
  parse(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null
    const date = parseBookingDate(value)
    return Number.isFinite(date.getTime()) && formatBookingDate(date) === value
      ? value
      : null
  },
  serialize: String,
})

export const checkoutIntentParsers = {
  mode: parseAsStringLiteral(["direct"] as const),
  billboardId: parseAsString,
  durationInMonths: parseAsInteger,
  startDate: bookingDateParser,
}

export const serializeCheckoutIntent = createSerializer(checkoutIntentParsers)

/** Read and validate direct-booking state while keeping it refresh-safe in the URL. */
export function useCheckoutIntent(): CheckoutIntent {
  const [{ mode, billboardId, durationInMonths, startDate }] = useQueryStates(
    checkoutIntentParsers
  )
  const hasDirectValues =
    billboardId !== null || durationInMonths !== null || startDate !== null
  if (mode !== "direct")
    return hasDirectValues ? { mode: "invalid-direct" } : { mode: "cart" }

  const parsed = orderItemSchema.safeParse({
    billboardId,
    durationInMonths,
    startDate,
  })
  return parsed.success
    ? { mode: "direct", item: parsed.data }
    : { mode: "invalid-direct" }
}
