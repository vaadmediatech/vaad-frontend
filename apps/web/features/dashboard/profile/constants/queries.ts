export const profileQueryKeys = {
  all: ["customer-profile"] as const,
  detail: (userId: string) => [...profileQueryKeys.all, userId] as const,
}
