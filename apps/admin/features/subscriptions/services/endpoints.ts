const subscriber = (id: string) =>
  `/newsletters/admins/${encodeURIComponent(id)}`

export const subscriptionEndpoints = {
  list: "/newsletters/admins",
  stats: "/newsletters/admins/stats",
  export: "/newsletters/admins/export",
  detail: subscriber,
} as const
