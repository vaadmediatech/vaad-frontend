import type { CommandPaletteItem } from "@vaad/ui/components/command-palette"
import type { DashboardNavigationItem } from "@vaad/ui/components/dashboard"
import { PlusIcon, TagIcon } from "lucide-react"
import type { Route } from "next"

import { adminNavigation, adminRoutes } from "@/constants/navigation"
import { settingsNavigation } from "@/features/settings/navigation"

export type AdminCommand = CommandPaletteItem & { href: Route }

// These destinations currently render placeholder pages.
const placeholderRoutes = new Set<string>([
  adminRoutes.subscriptions,
  adminRoutes.referrals,
])

const navigation: readonly DashboardNavigationItem<`/${string}`>[] = [
  ...adminNavigation.main,
  ...adminNavigation.footer,
]

const pages: AdminCommand[] = navigation.flatMap((item) => {
  if (item.children) {
    return item.children
      .filter((link) => !placeholderRoutes.has(link.href))
      .map((link) => ({
        id: link.href,
        label: link.title,
        kind: "page" as const,
        section: item.title === link.title ? undefined : item.title,
        keywords: [item.title],
        icon: item.icon,
        href: link.href,
      }))
  }
  if (placeholderRoutes.has(item.href)) return []
  return [
    {
      id: item.href,
      label: item.title,
      kind: "page" as const,
      icon: item.icon,
      href: item.href,
    },
  ]
})

const settingsCommands: AdminCommand[] = settingsNavigation.map((item) => ({
  id: item.href,
  label: item.title,
  kind: "page",
  section: "Settings",
  icon: item.icon,
  keywords: [...item.keywords, "settings"],
  href: item.href,
}))

/** Admin owns the available destinations and actions in the shared palette. */
export const adminCommands: readonly AdminCommand[] = [
  {
    id: "create-board",
    label: "Create board",
    kind: "action",
    section: "Boards",
    keywords: ["add", "billboard", "inventory"],
    icon: PlusIcon,
    href: adminRoutes.createBoard,
  },
  {
    id: "create-discount",
    label: "Create discount",
    kind: "action",
    section: "Boards",
    keywords: ["add", "promotion", "offer"],
    icon: TagIcon,
    href: adminRoutes.createDiscount,
  },
  ...pages,
  ...settingsCommands,
]
