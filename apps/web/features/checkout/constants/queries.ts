export const checkoutKeys = {
  all: ["checkout"] as const,
  summary: (userId: string, items: unknown) =>
    ["checkout", userId, "summary", items] as const,
  order: (userId: string, id: string) =>
    ["checkout", userId, "order", id] as const,
  saved: (userId: string) => ["checkout", userId, "saved"] as const,
  verification: (userId: string, reference?: string) =>
    ["checkout", userId, "verification", reference] as const,
}
