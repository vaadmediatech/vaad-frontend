export const customerBookingEndpoints = {
  stats: "/bookings/me/stats",
  list: "/bookings/me",
  cancellationReasons: "/bookings/me/cancellation-reasons",
  detail: (id: string) => `/bookings/me/${encodeURIComponent(id)}`,
  tracker: (id: string) => `/bookings/me/${encodeURIComponent(id)}/tracker`,
  report: (id: string) => `/bookings/me/${encodeURIComponent(id)}/report`,
  cancel: (id: string) => `/bookings/me/${encodeURIComponent(id)}/cancel`,
  renewal: (id: string) => `/bookings/me/${encodeURIComponent(id)}/renewal`,
} as const
