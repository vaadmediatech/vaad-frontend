export const paymentQueryKeys = {
  all: ["payments"] as const,
  invoice: (userId: string, orderId: string) =>
    [...paymentQueryKeys.all, userId, "invoice", orderId] as const,
}
