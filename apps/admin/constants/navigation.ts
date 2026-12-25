import type { DashboardNavigationItem } from "@vaad/ui/components/dashboard"
import {
  BellDotIcon,
  ClipboardIcon,
  CreditCardIcon,
  LayoutDashboardIcon,
  Repeat2Icon,
  ScanEyeIcon,
  SettingsIcon,
  UserRoundCogIcon,
  UsersRoundIcon,
  WalletIcon,
} from "lucide-react"
import type { Route } from "next"

/** Planned destinations remain explicit while their feature pages are implemented. */
export const adminRoutes = {
  board: "/board" as Route,
  boards: "/board" as Route,
  createBoard: "/board/create" as Route,
  boardDetails: (id: string) => `/board/${encodeURIComponent(id)}` as Route,
  boardDiscounts: "/board/discounts" as Route,
  createDiscount: "/board/discounts/create" as Route,
  discountDetails: (id: string) =>
    `/board/discounts/${encodeURIComponent(id)}` as Route,
  bookings: "/bookings" as Route,
  bookingDetails: (id: string) =>
    `/bookings/${encodeURIComponent(id)}` as Route,
  bookingCampaignReport: (id: string) =>
    `/bookings/${encodeURIComponent(id)}/campaign-report` as Route,
  transactionDetails: (id: string) =>
    `/transaction/${encodeURIComponent(id)}` as Route,
  revenue: "/transaction" as Route,
  expenses: "/transactions/expenses" as Route,
  mediaPartners: "/media-partners" as Route,
  mediaPartnerIds: "/media-partners/ids" as Route,
  mediaPartnerDetails: (id: string) =>
    `/media-partners/${encodeURIComponent(id)}` as Route,
  customers: "/customers" as Route,
  customerDetails: (id: string) =>
    `/customers/${encodeURIComponent(id)}` as Route,
  watchBillboard: "/watch-billboard" as Route,
  watchBoardDetails: (id: string) =>
    `/watch-billboard/${encodeURIComponent(id)}` as Route,
  subscriptions: "/subscriptions" as Route,
  referrals: "/referrals" as Route,
  settings: "/settings" as Route,
  adminProfile: "/settings/profile" as Route,
  rolesPermissions: "/settings/roles-permissions" as Route,
  teamMembers: "/settings/team-members" as Route,
  paymentCheckoutFees: "/settings/payment-checkout-fees" as Route,
  commissionConfiguration: "/settings/commission-configuration" as Route,
} as const

export const adminNavigation = {
  main: [
    { title: "Dashboard", href: "/", exact: true, icon: LayoutDashboardIcon },
    {
      title: "Boards",
      icon: ClipboardIcon,
      children: [
        { title: "Boards", href: adminRoutes.boards },
        { title: "Discounts", href: adminRoutes.boardDiscounts },
      ],
    },
    {
      title: "Bookings & Orders",
      href: adminRoutes.bookings,
      icon: CreditCardIcon,
    },
    {
      title: "Transactions",
      icon: WalletIcon,
      children: [
        { title: "Revenue", href: adminRoutes.revenue },
        { title: "Expenses", href: adminRoutes.expenses },
      ],
    },
    {
      title: "Media Partners",
      icon: UsersRoundIcon,
      children: [
        { title: "Partners", href: adminRoutes.mediaPartners },
        { title: "Partner IDs", href: adminRoutes.mediaPartnerIds },
      ],
    },
    { title: "Customers", href: adminRoutes.customers, icon: UserRoundCogIcon },
    {
      title: "Watch Billboard",
      href: adminRoutes.watchBillboard,
      icon: ScanEyeIcon,
    },
    {
      title: "Subscriptions",
      href: adminRoutes.subscriptions,
      icon: Repeat2Icon,
    },
  ],
  footer: [
    { title: "Notifications", href: "/notifications", icon: BellDotIcon },
    { title: "Settings", href: adminRoutes.settings, icon: SettingsIcon },
  ],
} as const satisfies Record<
  "main" | "footer",
  readonly DashboardNavigationItem<`/${string}`>[]
>
