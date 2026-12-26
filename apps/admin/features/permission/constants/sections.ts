/** Section identifiers returned by the admin role sections endpoint. */
export const permissionSections = {
  dashboard: "DASHBOARD",
  boards: "BOARDS",
  bookingsOrders: "BOOKINGS_ORDERS",
  transactions: "TRANSACTIONS",
  mediaPartners: "MEDIA_PARTNERS",
  customers: "CUSTOMERS",
  watchBoard: "WATCH_BOARD",
  blog: "BLOG",
  subscriptions: "SUBSCRIPTIONS",
  services: "SERVICES",
  referrals: "REFERRALS",
  settings: "SETTINGS",
} as const

export type PermissionSection =
  (typeof permissionSections)[keyof typeof permissionSections]
