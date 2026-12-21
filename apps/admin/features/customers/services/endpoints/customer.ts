const customer = (id: string) => `/customers/admins/${encodeURIComponent(id)}`

export const customerEndpoints = {
  list: "/customers/admins",
  stats: "/customers/admins/stats",
  signups: "/customers/admins/signups",
  export: "/customers/admins/export",
  reasons: "/customers/admins/reasons",
  detail: customer,
  bookings: (id: string) => `${customer(id)}/bookings`,
  payments: (id: string) => `${customer(id)}/payments`,
  deactivate: (id: string) => `${customer(id)}/deactivate`,
  reactivate: (id: string) => `${customer(id)}/reactivate`,
  nudge: (id: string) => `${customer(id)}/nudge`,
} as const
