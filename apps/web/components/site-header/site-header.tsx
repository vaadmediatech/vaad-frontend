"use client"

import { useSession } from "@vaad/auth/client"
import { Button } from "@vaad/ui/components/button"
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
import { cn } from "@vaad/ui/lib/utils"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

import { icons } from "@/constants/icons"
import { CartNavigation } from "@/features/cart/components/cart-navigation"
import { AuthenticatedUserMenu } from "@/features/dashboard/components/user-menu"
import { useScrollThreshold } from "@/hooks/use-scroll-threshold"

import { siteNavigation, type SiteNavigationItem } from "./navigation"

export type SiteHeaderProps = {
  appearance?: "transparent" | "solid"
}

export function SiteHeader({ appearance = "solid" }: SiteHeaderProps) {
  const pathname = usePathname()
  const { status } = useSession()
  const scrolled = useScrollThreshold(12)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [navigationValue, setNavigationValue] = useState<string | null>(null)

  const overlayHeader = appearance === "transparent"
  const transparent = overlayHeader && !scrolled && !mobileOpen

  return (
    <header
      className={cn(
        "sticky top-0 z-40 h-20",
        overlayHeader && "-mb-20",
        transparent
          ? "bg-transparent text-white"
          : scrolled
            ? "bg-background/85 text-foreground backdrop-blur-xl"
            : "bg-background text-foreground"
      )}
    >
      <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between gap-4 px-4 md:px-12 lg:px-20">
        <Logo
          href="/"
          variant={transparent ? "white" : "dark"}
          className="h-8 w-fit"
          priority
        />
        <div className="hidden xl:flex">
          <NavigationMenu
            value={navigationValue}
            onValueChange={setNavigationValue}
          >
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger
                  appearance={transparent ? "inverse" : "default"}
                >
                  Advertising
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid w-52 gap-1">
                    {siteNavigation.advertising.map((item) => (
                      <DesktopNavItem
                        key={item.href}
                        item={item}
                        onNavigate={() => setNavigationValue(null)}
                      />
                    ))}
                  </div>
                </NavigationMenuContent>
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
                      <DesktopNavItem
                        key={item.href}
                        item={item}
                        onNavigate={() => setNavigationValue(null)}
                      />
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
        <div className="flex items-center justify-end gap-2">
          {status === "authenticated" ? (
            <AuthenticatedUserMenu
              loginHref={
                pathname.startsWith("/dashboard") ? "/auth/login" : "/"
              }
            />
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
                <details className="rounded-lg">
                  <summary className="group flex cursor-pointer list-none items-center justify-between rounded-lg px-3 py-3 font-medium [&::-webkit-details-marker]:hidden">
                    Advertising
                    <icons.ChevronDown
                      aria-hidden="true"
                      className="size-4 text-muted-foreground transition-transform group-open:rotate-180 motion-reduce:transition-none"
                    />
                  </summary>
                  <div className="ml-3 border-l border-border pl-2">
                    {siteNavigation.advertising.map((item) => (
                      <MobileLink
                        key={item.href}
                        item={item}
                        onNavigate={() => setMobileOpen(false)}
                      />
                    ))}
                  </div>
                </details>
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
  onNavigate,
}: {
  item: SiteNavigationItem
  inverse?: boolean
  onNavigate?: () => void
}) {
  return (
    <NavigationMenuLink
      appearance={inverse ? "inverse" : "default"}
      render={<Link href={item.href} onClick={onNavigate} />}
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
