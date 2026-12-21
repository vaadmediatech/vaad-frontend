import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import { ChevronRightIcon } from "lucide-react"
import Link from "next/link"

import { settingsNavigation } from "./navigation"

export function SettingsPage() {
  return (
    <>
      <DashboardPageHeader
        title="Settings"
        description="Manage your account, team and platform settings."
      />
      <nav
        aria-label="Settings"
        className="divide-y rounded-xl border border-border bg-card"
      >
        {settingsNavigation.map(({ title, description, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-3 px-4 py-4 first:rounded-t-xl last:rounded-b-xl hover:bg-muted/50 focus-visible:outline-2 focus-visible:outline-ring sm:px-5"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
              <Icon aria-hidden="true" className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium">{title}</span>
              <span className="mt-0.5 block text-sm text-muted-foreground">
                {description}
              </span>
            </span>
            <ChevronRightIcon
              aria-hidden="true"
              className="size-4 text-muted-foreground"
            />
          </Link>
        ))}
      </nav>
    </>
  )
}
