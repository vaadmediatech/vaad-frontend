export const bookingEndpoints = {
  bookings: "/orders/admins/bookings",
  chart: "/orders/admins/bookings/chart",
  stats: "/dashboard/admins/bookings/stats",
  detail: (id: string) => `/orders/admins/bookings/${encodeURIComponent(id)}`,
  status: (id: string) =>
    `/orders/admins/bookings/${encodeURIComponent(id)}/status`,
  cancellationReasons: "/orders/admins/bookings/cancellation-reasons",
  cancel: (id: string) =>
    `/orders/admins/bookings/${encodeURIComponent(id)}/cancel`,
  report: (id: string) =>
    `/orders/admins/bookings/${encodeURIComponent(id)}/report`,
  reportImages: (id: string) =>
    `/orders/admins/bookings/${encodeURIComponent(id)}/report/images`,
  reportImage: (id: string, imageId: string) =>
    `/orders/admins/bookings/${encodeURIComponent(id)}/report/images/${encodeURIComponent(imageId)}`,
  deploymentStatus: (id: string) =>
    `/orders/admins/bookings/${encodeURIComponent(id)}/deployment-status`,
  completeDeployment: (id: string) =>
    `/orders/admins/bookings/${encodeURIComponent(id)}/deployment/complete`,
} as const
