export const bookingEndpoints = {
  bookings: "/orders/admins/bookings",
  chart: "/orders/admins/bookings/chart",
  stats: "/dashboard/admins/bookings/stats",
  detail: (id: string) => `/orders/admins/bookings/${encodeURIComponent(id)}`,
  status: (id: string) =>
    `/orders/admins/bookings/${encodeURIComponent(id)}/status`,
} as const
