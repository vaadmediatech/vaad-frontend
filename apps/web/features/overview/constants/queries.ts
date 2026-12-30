export const customerOverviewQueryKeys = {
  all: ["customer-overview"] as const,
  stats: () => [...customerOverviewQueryKeys.all, "stats"] as const,
  outstandingPayment: () =>
    [...customerOverviewQueryKeys.all, "outstanding-payment"] as const,
  activeCampaigns: () =>
    [...customerOverviewQueryKeys.all, "active-campaigns"] as const,
  activities: () => [...customerOverviewQueryKeys.all, "activities"] as const,
}
