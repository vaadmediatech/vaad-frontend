"use client"

import {
  CommandPalette,
  type CommandPaletteItem,
} from "@vaad/ui/components/command-palette"
import { useTopLoader } from "@vaad/ui/components/top-loader"
import type { Route } from "next"
import { usePathname, useRouter } from "next/navigation"

import {
  dashboardNavigation,
  dashboardRoutes,
} from "@/constants/dashboard-navigation"

type DashboardCommand = CommandPaletteItem & { href: Route }

const dashboardCommands: DashboardCommand[] = [
  ...dashboardNavigation.main.map((item) => ({
    id: item.href,
    label: item.title,
    kind: "page" as const,
    href: item.href,
    icon: item.icon,
  })),
  ...dashboardNavigation.footer.map((item) => ({
    id: item.href,
    label: item.title,
    kind: "page" as const,
    href: item.href,
    icon: item.icon,
  })),
]

export function DashboardCommandPalette() {
  const router = useRouter()
  const pathname = usePathname()
  const loader = useTopLoader()
  const currentItemId = dashboardCommands
    .filter(
      (item) =>
        item.href === pathname ||
        (item.href !== dashboardRoutes.home &&
          pathname.startsWith(`${item.href}/`))
    )
    .sort((a, b) => b.href.length - a.href.length)[0]?.id

  return (
    <CommandPalette
      items={dashboardCommands}
      currentItemId={currentItemId}
      onSelect={(command) => {
        if (command.href === pathname) return
        loader.start()
        router.push(command.href)
      }}
    />
  )
}
