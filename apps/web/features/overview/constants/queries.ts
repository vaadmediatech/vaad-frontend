export const customerOverviewQueryKeys = {
  all: ["customer-overview"] as const,
  stats: () => [...customerOverviewQueryKeys.all, "stats"] as const,
  outstandingPayment: () =>
    [...customerOverviewQueryKeys.all, "outstanding-payment"] as const,
  activeCampaigns: (page = 1, limit = 2) =>
    [
      ...customerOverviewQueryKeys.all,
      "active-campaigns",
      page,
      limit,
    ] as const,
  activities: (page = 1, limit = 4) =>
    [...customerOverviewQueryKeys.all, "activities", page, limit] as const,
  upcomingExpiration: () =>
    [...customerOverviewQueryKeys.all, "upcoming-expiration"] as const,
}
