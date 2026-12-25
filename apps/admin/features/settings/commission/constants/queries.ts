export const commissionKeys = {
  all: ["settings", "commission"] as const,
  settings: () => [...commissionKeys.all, "settings"] as const,
}
