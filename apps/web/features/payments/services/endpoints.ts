export const paymentEndpoints = {
  invoice: (orderId: string) => `/dashboard/me/invoices/${orderId}`,
  invoicePdf: (orderId: string) => `/dashboard/me/invoices/${orderId}/pdf`,
} as const
