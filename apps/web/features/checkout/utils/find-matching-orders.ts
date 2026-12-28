import type { Order, OrderItem } from "../schemas/checkout"

/** Finds saved orders that contain the same billboards, dates, and durations. */
export function findMatchingOrders(
  orders: readonly Order[],
  items: readonly OrderItem[]
) {
  return orders.filter(
    (order) =>
      order.bookings.length === items.length &&
      items.every((item) =>
        order.bookings.some(
          (booking) =>
            (typeof booking.billboard === "string"
              ? booking.billboard
              : booking.billboard._id) === item.billboardId &&
            booking.startDate.slice(0, 10) === item.startDate &&
            booking.durationInMonths === item.durationInMonths
        )
      )
  )
}
