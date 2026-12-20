const customer = (id: string) =>
  `/watch-boards/admins/${encodeURIComponent(id)}`

export const watchBoardEndpoints = {
  list: "/watch-boards/admins",
  stats: "/watch-boards/admins/stats",
  filters: "/watch-boards/admins/filters",
  detail: customer,
  boards: (id: string) => `${customer(id)}/boards`,
  nudge: (id: string) => `${customer(id)}/nudge`,
} as const
