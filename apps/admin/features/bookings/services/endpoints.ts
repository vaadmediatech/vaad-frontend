export const bookingEndpoints = {
  bookings: "/orders/admins/bookings",
  chart: "/orders/admins/bookings/chart",
  stats: "/dashboard/admins/bookings/stats",
  detail: (id: string) => `/orders/admins/bookings/${encodeURIComponent(id)}`,
  status: (id: string) =>
    `/orders/admins/bookings/${encodeURIComponent(id)}/status`,
  report: (id: string) =>
    `/orders/admins/bookings/${encodeURIComponent(id)}/report`,
  reportImages: (id: string) =>
    `/orders/admins/bookings/${encodeURIComponent(id)}/report/images`,
  reportImage: (id: string, imageId: string) =>
    `/orders/admins/bookings/${encodeURIComponent(id)}/report/images/${encodeURIComponent(imageId)}`,
  deploymentStatus: (id: string) =>
    `/orders/admins/bookings/${encodeURIComponent(id)}/deployment-status`,
} as const
