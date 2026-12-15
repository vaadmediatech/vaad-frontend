import type { DashboardNavigationItem } from "@vaad/ui/components/dashboard-navigation"
import {
  BellDotIcon,
  ClipboardIcon,
  CreditCardIcon,
  HandshakeIcon,
  LayoutDashboardIcon,
  Repeat2Icon,
  ScanEyeIcon,
  SettingsIcon,
  UserRoundCogIcon,
  UsersRoundIcon,
  WalletIcon,
} from "lucide-react"

export const adminNavigation = {
  main: [
    { title: "Dashboard", href: "/", exact: true, icon: LayoutDashboardIcon },
    {
      title: "Boards",
      icon: ClipboardIcon,
      children: [
        { title: "Boards", href: "/boards", exact: true },
        { title: "Discounts", href: "/boards/discounts" },
      ],
    },
    { title: "Bookings & Orders", href: "/bookings", icon: CreditCardIcon },
    {
      title: "Transactions",
      icon: WalletIcon,
      children: [
        { title: "Revenue", href: "/transactions/revenue" },
        { title: "Expenses", href: "/transactions/expenses" },
      ],
    },
    { title: "Media Partners", href: "/media-partners", icon: UsersRoundIcon },
    { title: "Customers", href: "/customers", icon: UserRoundCogIcon },
    { title: "Watch Billboard", href: "/watch-billboard", icon: ScanEyeIcon },
    { title: "Subscriptions", href: "/subscriptions", icon: Repeat2Icon },
    { title: "Referrals", href: "/referrals", icon: HandshakeIcon },
  ],
  footer: [
    { title: "Notifications", href: "/notifications", icon: BellDotIcon },
    { title: "Settings", href: "/settings", icon: SettingsIcon },
  ],
} as const satisfies Record<
  "main" | "footer",
  readonly DashboardNavigationItem<`/${string}`>[]
>
