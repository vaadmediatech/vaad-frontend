"use client"

import {
  LogoutButton,
  LogoutProgress,
  SessionGate,
  useLogout,
  useSession,
} from "@vaad/auth/client"
import {
  DashboardContent,
  DashboardHeader,
  DashboardNavigation,
  DashboardShell,
  DashboardSidebar,
} from "@vaad/ui/components/dashboard"
import { UserDropdown } from "@vaad/ui/components/user-dropdown"
import { LayoutDashboardIcon } from "lucide-react"
import type { ReactNode } from "react"

const navigation = [
  { title: "Workspace", href: "/", icon: LayoutDashboardIcon, exact: true },
] as const

/** Minimal partner shell that owns session gating and shared dashboard chrome. */
export function PartnersDashboard({ children }: { children: ReactNode }) {
  const { data: session } = useSession()
  const { logout, isPending } = useLogout({ loginHref: "/auth/login" })
  const name = session?.user?.name || "Media partner"

  return (
    <>
      <LogoutProgress active={isPending} />
      <SessionGate
        audience="media-partners"
        loginHref="/auth/login"
        renewHref="/auth/renew"
      >
        <DashboardShell
          defaultOpen
          sidebar={
            <DashboardSidebar homeHref="/">
              <DashboardNavigation items={navigation} />
            </DashboardSidebar>
          }
        >
          <DashboardHeader
            actions={
              <UserDropdown name={name} email={session?.user?.email}>
                <LogoutButton onLogout={logout} pending={isPending} />
              </UserDropdown>
            }
          />
          <DashboardContent>{children}</DashboardContent>
        </DashboardShell>
      </SessionGate>
    </>
  )
}
