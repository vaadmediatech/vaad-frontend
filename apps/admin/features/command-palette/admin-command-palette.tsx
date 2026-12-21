"use client"

import { CommandPalette } from "@vaad/ui/components/command-palette"
import { useTopLoader } from "@vaad/ui/components/top-loader"
import { usePathname, useRouter } from "next/navigation"

import { adminCommands } from "./catalogue"

export function AdminCommandPalette() {
  const router = useRouter()
  const pathname = usePathname()
  const loader = useTopLoader()

  return (
    <CommandPalette
      items={adminCommands}
      currentItemId={
        adminCommands.find(
          (command) => command.kind === "page" && command.href === pathname
        )?.id
      }
      onSelect={(command) => {
        if (command.href === pathname) return
        loader.start()
        router.push(command.href)
      }}
    />
  )
}
