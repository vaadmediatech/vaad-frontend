import type { DashboardNavigationItem } from "@vaad/ui/components/dashboard"
import {
  BellDotIcon,
  ClipboardIcon,
  CreditCardIcon,
  FileCheck2Icon,
  LayoutDashboardIcon,
  SettingsIcon,
  WalletIcon,
} from "lucide-react"
import type { Route } from "next"

export const partnerRoutes = {
  dashboard: "/",
  boards: "/board",
  discounts: "/board/discounts",
  bookings: "/bookings",
  transactions: "/transaction",
  notifications: "/notifications",
  settings: "/settings",
  registration: "/account-registration",
} as const satisfies Record<string, Route>

export const partnerNavigation = {
  main: [
    {
      title: "Dashboard",
      href: partnerRoutes.dashboard,
      icon: LayoutDashboardIcon,
      exact: true,
    },
    {
      title: "Boards",
      icon: ClipboardIcon,
      children: [
        { title: "Boards", href: partnerRoutes.boards },
        { title: "Discounts", href: partnerRoutes.discounts },
      ],
    },
    {
      title: "Bookings & Orders",
      href: partnerRoutes.bookings,
      icon: CreditCardIcon,
    },
    {
      title: "Transactions",
      href: partnerRoutes.transactions,
      icon: WalletIcon,
    },
  ],
  footer: [
    {
      title: "Notification",
      href: partnerRoutes.notifications,
      icon: BellDotIcon,
    },
    { title: "Settings", href: partnerRoutes.settings, icon: SettingsIcon },
  ],
} as const satisfies Record<
  "main" | "footer",
  readonly DashboardNavigationItem[]
>

const pages = [...partnerNavigation.main, ...partnerNavigation.footer].flatMap(
  (item) => {
    const links = "children" in item ? item.children : [item]
    return links.map(({ title, href }) => ({
      id: href,
      label: title,
      kind: "page" as const,
      icon: item.icon,
      section:
        "children" in item && title !== item.title ? item.title : undefined,
    }))
  }
)

export const partnerCommands = [
  ...pages,
  {
    id: partnerRoutes.registration,
    label: "Account Registration",
    kind: "page",
    keywords: ["profile", "verification"],
    icon: FileCheck2Icon,
  },
] as const
