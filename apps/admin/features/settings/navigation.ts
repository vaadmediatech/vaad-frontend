import {
  BadgePercentIcon,
  CreditCardIcon,
  ShieldCheckIcon,
  UserRoundIcon,
  UsersRoundIcon,
} from "lucide-react"

import { adminRoutes } from "@/constants/navigation"

export const settingsNavigation = [
  {
    title: "Admin profile",
    description: "View and manage your admin profile.",
    href: adminRoutes.adminProfile,
    icon: UserRoundIcon,
    keywords: ["account", "personal"],
  },
  {
    title: "Roles & permissions",
    description: "Manage roles and access permissions.",
    href: adminRoutes.rolesPermissions,
    icon: ShieldCheckIcon,
    keywords: ["access", "authorization"],
  },
  {
    title: "Team members",
    description: "Manage administrators and team access.",
    href: adminRoutes.teamMembers,
    icon: UsersRoundIcon,
    keywords: ["HR", "staff", "admins", "users"],
  },
  {
    title: "Payment & checkout fees",
    description: "Configure payment and checkout fees.",
    href: adminRoutes.paymentCheckoutFees,
    icon: CreditCardIcon,
    keywords: ["payments", "charges"],
  },
  {
    title: "Commission configuration",
    description: "Manage booking commission settings.",
    href: adminRoutes.commissionConfiguration,
    icon: BadgePercentIcon,
    keywords: ["booking commission"],
  },
] as const
