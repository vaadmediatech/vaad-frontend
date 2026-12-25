export const profileKeys = {
  all: ["admin-profile"] as const,
  detail: () => [...profileKeys.all, "detail"] as const,
}
