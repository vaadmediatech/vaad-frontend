export const checkoutEndpoints = {
  summary: "/orders/summary",
  initiate: "/orders/initiate-payments",
  saved: "/orders/pay-later",
  order: (id: string) => `/orders/${id}`,
  pay: (id: string) => `/orders/${id}/pay`,
  verify: "/payments/verify",
} as const
