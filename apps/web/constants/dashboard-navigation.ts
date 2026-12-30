import type { DashboardNavigationItem } from "@vaad/ui/components/dashboard"
import {
  BellIcon,
  BriefcaseBusinessIcon,
  CreditCardIcon,
  HeadsetIcon,
  LayoutDashboardIcon,
  ListChecksIcon,
  SettingsIcon,
} from "lucide-react"
import type { Route } from "next"

export const dashboardRoutes = {
  home: "/dashboard" as Route,
  watchlist: "/dashboard/watchlist" as Route,
  bookings: "/dashboard/bookings" as Route,
  activeCampaigns: "/dashboard/active-campaigns" as Route,
  activities: "/dashboard/activities" as Route,
  transactions: "/dashboard/transactions" as Route,
  help: "/dashboard/help" as Route,
  notifications: "/dashboard/notifications" as Route,
  settings: "/dashboard/settings/profile" as Route,
} as const

export const dashboardNavigation = {
  main: [
    {
      title: "Dashboard",
      href: dashboardRoutes.home,
      exact: true,
      icon: LayoutDashboardIcon,
    },
    {
      title: "Watch list",
      href: dashboardRoutes.watchlist,
      icon: ListChecksIcon,
    },
    {
      title: "My Bookings",
      href: dashboardRoutes.bookings,
      icon: BriefcaseBusinessIcon,
    },
    {
      title: "Transaction",
      href: dashboardRoutes.transactions,
      icon: CreditCardIcon,
    },
    {
      title: "Help & Support",
      href: dashboardRoutes.help,
      icon: HeadsetIcon,
    },
  ],
  footer: [
    {
      title: "Notification",
      href: dashboardRoutes.notifications,
      icon: BellIcon,
    },
    {
      title: "Settings",
      href: dashboardRoutes.settings,
      icon: SettingsIcon,
    },
  ],
} as const satisfies {
  main: readonly DashboardNavigationItem[]
  footer: readonly DashboardNavigationItem[]
}
