"use client"

import {
  LogoutButton,
  LogoutProgress,
  SessionGate,
  useLogout,
  useSession,
} from "@vaad/auth/client"
import { CommandPalette } from "@vaad/ui/components/command-palette"
import {
  DashboardContent,
  DashboardHeader,
  DashboardNavigation,
  DashboardShell,
  DashboardSidebar,
} from "@vaad/ui/components/dashboard"
import { DropdownMenuItem } from "@vaad/ui/components/dropdown-menu"
import {
  NotificationPopover,
  useNotifications,
} from "@vaad/ui/components/notification"
import { Separator } from "@vaad/ui/components/separator"
import { UserDropdown } from "@vaad/ui/components/user-dropdown"
import { FileCheck2Icon, SettingsIcon } from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import type { ReactNode } from "react"

import {
  partnerCommands,
  partnerNavigation,
  partnerRoutes,
} from "@/constants/navigation"

import { usePartnerNavigation } from "../hooks/use-partner-navigation"
import { PartnerNotifications } from "./partner-notifications"

export type PartnersDashboardProps = { children: ReactNode }
export function PartnersDashboard({ children }: PartnersDashboardProps) {
  const { link } = usePartnerNavigation()
  const main = partnerNavigation.main.map((item) =>
    "children" in item
      ? {
          ...item,
          children: item.children.map((child) => ({
            ...child,
            href: link(child.href),
          })),
        }
      : { ...item, href: link(item.href) }
  )
  const footer = partnerNavigation.footer.map((item) => ({
    ...item,
    href: link(item.href),
  }))
  const { logout, isPending } = useLogout({ loginHref: "/auth/login" })

  return (
    <>
      <LogoutProgress active={isPending} />
      <SessionGate
        audience="media-partners"
        loginHref="/auth/login"
        renewHref="/auth/renew"
      >
        <PartnerNotifications>
          <DashboardShell
            defaultOpen
            sidebar={
              <DashboardSidebar
                homeHref={link(partnerRoutes.dashboard)}
                footer={
                  <DashboardNavigation
                    label="Workspace settings"
                    items={footer}
                  />
                }
              >
                <DashboardNavigation items={main} />
              </DashboardSidebar>
            }
          >
            <PartnerHeader logout={logout} isPending={isPending} />
            <DashboardContent>{children}</DashboardContent>
          </DashboardShell>
        </PartnerNotifications>
      </SessionGate>
    </>
  )
}

function PartnerHeader({
  logout,
  isPending,
}: Pick<ReturnType<typeof useLogout>, "logout" | "isPending">) {
  const { data: session } = useSession()
  const router = useRouter()
  const pathname = usePathname()
  const { items, markRead, markAllRead } = useNotifications()
  const { registrationHref, link } = usePartnerNavigation()
  return (
    <DashboardHeader
      search={
        <CommandPalette
          items={partnerCommands}
          currentItemId={pathname}
          onSelect={(item) => router.push(link(item.id))}
        />
      }
      actions={
        <>
          <NotificationPopover
            items={items}
            onMarkRead={markRead}
            onMarkAllRead={markAllRead}
            viewAllHref={link(partnerRoutes.notifications)}
          />
          <Separator orientation="vertical" tone="subtle" size="compact" />
          <UserDropdown
            name={session?.user?.name || "Media partner"}
            email={session?.user?.email}
          >
            <DropdownMenuItem
              render={<Link href={link(partnerRoutes.settings)} />}
            >
              <SettingsIcon aria-hidden="true" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuItem render={<Link href={registrationHref} />}>
              <FileCheck2Icon aria-hidden="true" />
              Account Registration
            </DropdownMenuItem>
            <DropdownMenuItem
              nativeButton
              render={
                <LogoutButton
                  variant="ghost"
                  className="w-full justify-start"
                  onLogout={logout}
                  pending={isPending}
                />
              }
            />
          </UserDropdown>
        </>
      }
    />
  )
}
