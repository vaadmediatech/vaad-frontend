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
import { NotificationTray } from "@vaad/ui/components/notification"
import { Separator } from "@vaad/ui/components/separator"
import { UserDropdown } from "@vaad/ui/components/user-dropdown"
import { FileCheck2Icon, LayoutDashboardIcon } from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useQueryState } from "nuqs"
import type { ReactNode } from "react"

import { RegistrationNotification } from "@/features/registration/components/registration-notification"

const navigation = [
  { title: "Dashboard", href: "/", icon: LayoutDashboardIcon, exact: true },
] as const

export type PartnersDashboardProps = { children: ReactNode }
export function PartnersDashboard({ children }: PartnersDashboardProps) {
  const { logout, isPending } = useLogout({ loginHref: "/auth/login" })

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
          <PartnerHeader logout={logout} isPending={isPending} />
          <DashboardContent>{children}</DashboardContent>
        </DashboardShell>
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
  const [mode] = useQueryState("preview")
  const preview =
    process.env.NODE_ENV === "development" &&
    (mode === "dashboard" || mode === "registration" || mode === "submitted")
  const submitted = preview && mode === "submitted"
  const registrationHref = !preview
    ? "/account-registration"
    : submitted
      ? "/onboarding?preview=submitted"
      : "/account-registration?preview=dashboard"
  const commands = [
    {
      id: "/",
      label: "Dashboard",
      kind: "page",
      icon: LayoutDashboardIcon,
      href: !preview
        ? "/"
        : submitted
          ? "/?preview=submitted"
          : "/?preview=dashboard",
    },
    {
      id: "/account-registration",
      label: "Account Registration",
      kind: "page",
      keywords: ["profile", "settings", "verification"],
      icon: FileCheck2Icon,
      href: registrationHref,
    },
  ] as const
  return (
    <DashboardHeader
      search={
        <CommandPalette
          items={commands}
          currentItemId={pathname}
          onSelect={(item) => router.push(item.href)}
        />
      }
      actions={
        <>
          <NotificationTray>
            <RegistrationNotification
              href={registrationHref}
              preview={
                preview ? (submitted ? "submitted" : "dashboard") : undefined
              }
            />
          </NotificationTray>
          <Separator orientation="vertical" tone="subtle" size="compact" />
          <UserDropdown
            name={session?.user?.name || "Media partner"}
            email={session?.user?.email}
          >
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
