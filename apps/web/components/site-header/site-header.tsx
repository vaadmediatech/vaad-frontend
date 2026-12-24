"use client"

import { useLogout, useSession } from "@vaad/auth/client"
import { Button } from "@vaad/ui/components/button"
import { DropdownMenuItem } from "@vaad/ui/components/dropdown-menu"
import { Logo } from "@vaad/ui/components/logo"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@vaad/ui/components/navigation-menu"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@vaad/ui/components/sheet"
import { UserDropdown } from "@vaad/ui/components/user-dropdown"
import { cn } from "@vaad/ui/lib/utils"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

import { icons } from "@/constants/icons"
import { CartNavigation } from "@/features/cart/components/cart-navigation"
import { useScrollThreshold } from "@/hooks/use-scroll-threshold"

import { siteNavigation, type SiteNavigationItem } from "./navigation"

export type SiteHeaderProps = {
  appearance?: "transparent" | "solid"
}

export function SiteHeader({ appearance = "solid" }: SiteHeaderProps) {
  const pathname = usePathname()
  const { data: session, status } = useSession()
  const { logout, isPending } = useLogout({
    loginHref: pathname.startsWith("/dashboard") ? "/auth/login" : "/",
  })
  const scrolled = useScrollThreshold(12)
  const [mobileOpen, setMobileOpen] = useState(false)

  const overlayHeader =
    appearance === "transparent" &&
    (pathname === "/" ||
      pathname.startsWith("/checkout") ||
      pathname.startsWith("/billboards/"))
  const transparent = overlayHeader && !scrolled && !mobileOpen
  const user = session?.user

  return (
    <header
      className={cn(
        "sticky top-0 z-40 h-20 transition-colors duration-200 motion-reduce:transition-none",
        overlayHeader && "-mb-20",
        transparent
          ? "bg-transparent text-white"
          : scrolled
            ? "bg-background/85 text-foreground backdrop-blur-xl"
            : "bg-background text-foreground"
      )}
    >
      <div className="mx-auto grid h-full max-w-[1600px] grid-cols-[1fr_auto] items-center gap-4 px-4 md:px-12 lg:px-20 xl:grid-cols-[1fr_auto_1fr]">
        <Logo
          href="/"
          variant={transparent ? "white" : "dark"}
          className="h-8"
          priority
        />
        <div className="hidden xl:flex">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <DesktopNavItem
                  item={siteNavigation.outdoor}
                  inverse={transparent}
                />
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger
                  appearance={transparent ? "inverse" : "default"}
                >
                  Services
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid w-52 gap-1">
                    {siteNavigation.services.map((item) => (
                      <DesktopNavItem key={item.href} item={item} />
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
              {siteNavigation.primary.map((item) => (
                <NavigationMenuItem key={item.href}>
                  <DesktopNavItem item={item} inverse={transparent} />
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
        <div className="flex items-center justify-end gap-0 sm:gap-2">
          {status === "authenticated" && user ? (
            <>
              <UserDropdown
                name={user.name || "Account"}
                email={user.email}
                image={user.image}
              >
                {(
                  [
                    ["Dashboard", "/dashboard"],
                    ["My Bookings", "/dashboard/bookings"],
                    ["Transactions", "/dashboard/transactions"],
                    ["Watchlist", "/dashboard/watchlist"],
                    ["My Account", "/settings/profile"],
                  ] as const
                ).map(([label, href]) => (
                  <DropdownMenuItem key={href} render={<Link href={href} />}>
                    {label}
                  </DropdownMenuItem>
                ))}
                <DropdownMenuItem
                  disabled={isPending}
                  onClick={() => void logout()}
                >
                  Log out
                </DropdownMenuItem>
              </UserDropdown>
            </>
          ) : status === "unauthenticated" ? (
            <div className="hidden items-center gap-2 sm:flex">
              <Button
                nativeButton={false}
                variant={transparent ? "outline-inverse" : "outline-primary"}
                className="w-28"
                render={<Link href="/auth/login" />}
              >
                Log in
              </Button>
              <Button
                nativeButton={false}
                className="w-28"
                render={<Link href="/auth/sign-up" />}
              >
                Sign up
              </Button>
            </div>
          ) : null}
          <CartNavigation inverse={transparent} />
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="xl:hidden"
                  aria-label="Open navigation"
                />
              }
            >
              <icons.Menu />
            </SheetTrigger>
            <SheetContent className="w-[min(90vw,24rem)] overflow-y-auto">
              <SheetHeader>
                <Logo href="/" className="h-8" />
                <SheetTitle className="sr-only">Navigation</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="space-y-1 px-4">
                <MobileLink
                  item={siteNavigation.outdoor}
                  onNavigate={() => setMobileOpen(false)}
                />
                <details className="rounded-lg">
                  <summary className="group flex cursor-pointer list-none items-center justify-between rounded-lg px-3 py-3 font-medium [&::-webkit-details-marker]:hidden">
                    Services
                    <icons.ChevronDown
                      aria-hidden="true"
                      className="size-4 text-muted-foreground transition-transform group-open:rotate-180 motion-reduce:transition-none"
                    />
                  </summary>
                  <div className="ml-3 border-l border-border pl-2">
                    {siteNavigation.services.map((item) => (
                      <MobileLink
                        key={item.href}
                        item={item}
                        onNavigate={() => setMobileOpen(false)}
                      />
                    ))}
                  </div>
                </details>
                {siteNavigation.primary.map((item) => (
                  <MobileLink
                    key={item.href}
                    item={item}
                    onNavigate={() => setMobileOpen(false)}
                  />
                ))}
                {status === "unauthenticated" && (
                  <div className="grid grid-cols-2 gap-2 pt-4">
                    <Button
                      nativeButton={false}
                      variant="outline"
                      className="w-full"
                      render={
                        <Link
                          href="/auth/login"
                          onClick={() => setMobileOpen(false)}
                        />
                      }
                    >
                      Log in
                    </Button>
                    <Button
                      nativeButton={false}
                      className="w-full"
                      render={
                        <Link
                          href="/auth/sign-up"
                          onClick={() => setMobileOpen(false)}
                        />
                      }
                    >
                      Sign up
                    </Button>
                  </div>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

function DesktopNavItem({
  item,
  inverse = false,
}: {
  item: SiteNavigationItem
  inverse?: boolean
}) {
  return (
    <NavigationMenuLink
      appearance={inverse ? "inverse" : "default"}
      render={<Link href={item.href} />}
    >
      {item.label}
    </NavigationMenuLink>
  )
}

function MobileLink({
  item,
  onNavigate,
}: {
  item: SiteNavigationItem
  onNavigate: () => void
}) {
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className="block rounded-lg px-3 py-3 text-sm font-medium hover:bg-muted"
    >
      {item.label}
    </Link>
  )
}
