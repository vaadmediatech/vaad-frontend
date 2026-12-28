import type { Route } from "next"

import type { MarketingService } from "@/features/marketing/data/services"

/** Shared destinations available from public site pages. */
export const publicRoutes = {
  home: "/" as Route,
  about: "/about" as Route,
  faqs: "/faqs" as Route,
  blog: "/blog" as Route,
  howItWorks: "/#how-it-works" as Route,
  billboards: "/#billboards" as Route,
  explore: "/explore" as Route,
  outdoorAdvertising: "/outdoor-advertising" as Route,
  transitAdvertising: "/transit-advertising" as Route,
  partner: "/partner" as Route,
  contact: "/contact" as Route,
  cart: "/cart" as Route,
  quote: "/quote" as Route,
  services: "/services" as Route,
  service: (slug: MarketingService) => `/services/${slug}` as Route,
  arconVetting: "/services/arcon-vetting" as Route,
  advertisersBookingPolicy: "/legal/advertisers-booking-policy" as Route,
  mediaPartnerPolicy: "/legal/media-partner-policy" as Route,
  privacyPolicy: "/legal/privacy-policy" as Route,
  termsAndConditions: "/legal/terms-and-conditions" as Route,
  login: "/auth/login" as Route,
  signUp: "/auth/sign-up" as Route,
} as const

/** Authenticated customer destinations. */
export const privateRoutes = {
  dashboard: "/dashboard" as Route,
  bookings: "/dashboard/bookings" as Route,
  transactions: "/dashboard/transactions" as Route,
  watchlist: "/dashboard/watchlist" as Route,
  help: "/dashboard/help" as Route,
  notifications: "/dashboard/notifications" as Route,
  settings: "/dashboard/settings/profile" as Route,
} as const
