"use client"

import { CommandPalette } from "@vaad/ui/components/command-palette"
import { useTopLoader } from "@vaad/ui/components/top-loader"
import { usePathname, useRouter } from "next/navigation"
import { useMemo } from "react"

import { adminRoutes } from "@/constants/navigation"
import { usePermission } from "@/features/permission/hooks/use-permission"

import { adminCommands, getAccessibleAdminCommands } from "./catalogue"

export function AdminCommandPalette() {
  const router = useRouter()
  const pathname = usePathname()
  const loader = useTopLoader()
  const permission = usePermission()
  const commands = useMemo(
    () =>
      permission.isPending
        ? adminCommands
        : getAccessibleAdminCommands(permission.can),
    [permission.can, permission.isPending]
  )
  const currentItemId = pathname.startsWith(`${adminRoutes.teamMembers}/`)
    ? adminRoutes.rolesPermissions
    : commands
        .filter(
          (command) =>
            command.kind === "page" &&
            (command.href === pathname ||
              (command.href !== "/" && pathname.startsWith(`${command.href}/`)))
        )
        .sort((a, b) => b.href.length - a.href.length)[0]?.id

  return (
    <CommandPalette
      items={commands}
      currentItemId={currentItemId}
      onSelect={(command) => {
        if (command.href === pathname) return
        loader.start()
        router.push(command.href)
      }}
    />
  )
}
