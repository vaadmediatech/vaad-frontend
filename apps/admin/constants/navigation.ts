import {
  BellDotIcon,
  BriefcaseBusinessIcon,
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

import { permissionSections } from "@/features/permission/constants/sections"
import type {
  PermissionedNavigation,
  PermissionRequirement,
} from "@/features/permission/types"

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
  expenseDetails: (id: string) =>
    `/transactions/expenses/${encodeURIComponent(id)}` as Route,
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
  services: "/services" as Route,
  serviceRequestDetails: (id: string) =>
    `/services/${encodeURIComponent(id)}` as Route,
  referrals: "/referrals" as Route,
  settings: "/settings" as Route,
  adminProfile: "/settings/profile" as Route,
  rolesPermissions: "/settings/roles-permissions" as Route,
  teamMembers: "/settings/team-members" as Route,
  paymentCheckoutFees: "/settings/payment-checkout-fees" as Route,
  commissionConfiguration: "/settings/commission-configuration" as Route,
} as const

const viewPermission = (
  section: PermissionRequirement["section"]
): PermissionRequirement => ({
  section,
  access: "VIEW",
})

export const adminNavigation = {
  home: {
    href: "/",
    permission: viewPermission(permissionSections.dashboard),
  },
  main: [
    {
      title: "Dashboard",
      href: "/",
      exact: true,
      icon: LayoutDashboardIcon,
      permission: viewPermission(permissionSections.dashboard),
    },
    {
      title: "Boards",
      icon: ClipboardIcon,
      children: [
        {
          title: "Boards",
          href: adminRoutes.boards,
          permission: viewPermission(permissionSections.boards),
        },
        {
          title: "Discounts",
          href: adminRoutes.boardDiscounts,
          permission: viewPermission(permissionSections.boards),
        },
      ],
    },
    {
      title: "Bookings & Orders",
      href: adminRoutes.bookings,
      icon: CreditCardIcon,
      permission: viewPermission(permissionSections.bookingsOrders),
    },
    {
      title: "Transactions",
      icon: WalletIcon,
      children: [
        {
          title: "Revenue",
          href: adminRoutes.revenue,
          permission: viewPermission(permissionSections.transactions),
        },
        {
          title: "Expenses",
          href: adminRoutes.expenses,
          permission: viewPermission(permissionSections.transactions),
        },
      ],
    },
    {
      title: "Media Partners",
      icon: UsersRoundIcon,
      children: [
        {
          title: "Partners",
          href: adminRoutes.mediaPartners,
          permission: viewPermission(permissionSections.mediaPartners),
        },
        {
          title: "Partner IDs",
          href: adminRoutes.mediaPartnerIds,
          permission: viewPermission(permissionSections.mediaPartners),
        },
      ],
    },
    {
      title: "Customers",
      href: adminRoutes.customers,
      icon: UserRoundCogIcon,
      permission: viewPermission(permissionSections.customers),
    },
    {
      title: "Watch Billboard",
      href: adminRoutes.watchBillboard,
      icon: ScanEyeIcon,
      permission: viewPermission(permissionSections.watchBoard),
    },
    {
      title: "Subscriptions",
      href: adminRoutes.subscriptions,
      icon: Repeat2Icon,
      permission: viewPermission(permissionSections.subscriptions),
    },
    {
      title: "Services",
      href: adminRoutes.services,
      icon: BriefcaseBusinessIcon,
      permission: viewPermission(permissionSections.services),
    },
  ],
  footer: [
    {
      title: "Notifications",
      href: "/notifications",
      icon: BellDotIcon,
      permission: null,
    },
    {
      title: "Settings",
      href: adminRoutes.settings,
      icon: SettingsIcon,
      permission: viewPermission(permissionSections.settings),
    },
  ],
} as const satisfies PermissionedNavigation
