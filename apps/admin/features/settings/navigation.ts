import {
  BadgePercentIcon,
  CreditCardIcon,
  ShieldCheckIcon,
  UserRoundIcon,
} from "lucide-react"

import { adminRoutes } from "@/constants/navigation"

export const settingsNavigation = [
  {
    title: "Admin Profile",
    description: "Manage your name, email and contact details.",
    href: adminRoutes.adminProfile,
    icon: UserRoundIcon,
    keywords: ["account", "personal"],
  },
  {
    title: "Roles & Permissions",
    description: "Manage admin roles and access permissions.",
    href: adminRoutes.rolesPermissions,
    icon: ShieldCheckIcon,
    keywords: ["access", "authorization"],
  },
  {
    title: "Payment & Checkout Fees",
    description: "Configure service fees applied during checkout.",
    href: adminRoutes.paymentCheckoutFees,
    icon: CreditCardIcon,
    keywords: ["payments", "charges"],
  },
  {
    title: "Commission Configuration",
    description: "Set the commission percentage deducted per board booking.",
    href: adminRoutes.commissionConfiguration,
    icon: BadgePercentIcon,
    keywords: ["booking commission"],
  },
] as const
