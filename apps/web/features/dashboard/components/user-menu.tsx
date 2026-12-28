"use client"

import {
  LogoutButton,
  LogoutProgress,
  useLogout,
  useSession,
} from "@vaad/auth/client"
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@vaad/ui/components/dropdown-menu"
import { UserDropdown } from "@vaad/ui/components/user-dropdown"
import type { Route } from "next"
import Link from "next/link"
import { useState } from "react"

import { dashboardRoutes } from "@/constants/dashboard-navigation"
import { useCustomerProfile } from "@/features/dashboard/profile/hooks/queries/use-customer-profile"

export type UserMenuLink = { label: string; href: Route }

const defaultLinks: readonly UserMenuLink[] = [
  { label: "Dashboard", href: dashboardRoutes.home },
  { label: "My bookings", href: dashboardRoutes.bookings },
  { label: "Transactions", href: dashboardRoutes.transactions },
  { label: "Watch list", href: dashboardRoutes.watchlist },
  { label: "Settings", href: dashboardRoutes.settings },
]

/** Authenticated customer menu used by both the site header and dashboard shell. */
export function AuthenticatedUserMenu({
  loginHref = "/auth/login",
  links = defaultLinks,
  showLogoutProgress = false,
  showProfileAvatar = false,
}: {
  loginHref?: Route
  links?: readonly UserMenuLink[]
  showLogoutProgress?: boolean
  showProfileAvatar?: boolean
}) {
  const { data: session } = useSession()
  const { logout, isPending } = useLogout({ loginHref })
  const [menuOpen, setMenuOpen] = useState(false)
  const user = session?.user
  const profile = useCustomerProfile(showProfileAvatar ? (user?.id ?? "") : "")

  if (!user) return null

  return (
    <>
      {showLogoutProgress && <LogoutProgress active={isPending} />}
      <UserDropdown
        name={user.name || "Account"}
        email={user.email}
        image={
          showProfileAvatar ? (profile.data?.avatar ?? undefined) : user.image
        }
        compactTrigger
        open={menuOpen}
        onOpenChange={setMenuOpen}
      >
        {links.map(({ label, href }) => (
          <DropdownMenuItem key={href} render={<Link href={href} />}>
            {label}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          nativeButton
          render={
            <LogoutButton
              variant="ghost"
              className="w-full justify-start"
              onLogout={async () => {
                setMenuOpen(false)
                await logout()
              }}
              pending={isPending}
            />
          }
        />
      </UserDropdown>
    </>
  )
}
