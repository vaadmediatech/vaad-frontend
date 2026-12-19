"use client"

import { ChevronDownIcon, type LucideIcon } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import type { Route } from "next"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

import { getActivePathLink, isCurrentPath } from "../../lib/utils"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../collapsible"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../dropdown-menu"
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "../sidebar"

export type DashboardNavigationLink<T extends string = string> = {
  title: string
  href: Route<T>
  exact?: boolean
}

export type DashboardNavigationItem<T extends string = string> = {
  title: string
  icon: LucideIcon
} & (
  | { href: Route<T>; exact?: boolean; children?: never }
  | { href?: never; children: readonly DashboardNavigationLink<T>[] }
)

export type DashboardNavigationProps<T extends string = string> = {
  items: readonly DashboardNavigationItem<T>[]
  label?: string
}

function NavigationLabel({
  title,
  icon: Icon,
}: Pick<DashboardNavigationItem, "title" | "icon">) {
  const reducedMotion = useReducedMotion()
  return (
    <motion.span
      className="flex min-w-0 flex-1 items-center gap-3 group-data-[collapsible=icon]:justify-center"
      initial={false}
      whileHover={reducedMotion ? undefined : "hover"}
    >
      <motion.span
        className="flex shrink-0"
        variants={{ hover: { rotate: -4, scale: 1.04 } }}
        transition={{ duration: 0.15, ease: [0.23, 1, 0.32, 1] }}
      >
        <Icon aria-hidden="true" />
      </motion.span>
      <motion.span
        className="truncate group-data-[collapsible=icon]:hidden"
        variants={{ hover: { x: 2 } }}
        transition={{ duration: 0.15, ease: [0.23, 1, 0.32, 1] }}
      >
        {title}
      </motion.span>
    </motion.span>
  )
}

function NavigationGroup<T extends string>({
  item,
}: {
  item: DashboardNavigationItem<T> & {
    children: readonly DashboardNavigationLink<T>[]
  }
}) {
  const pathname = usePathname()
  const { state, isMobile, setOpenMobile } = useSidebar()
  const activeLink = getActivePathLink(pathname, item.children)
  const active = !!activeLink
  const [expansion, setExpansion] = useState<{
    pathname: string
    open: boolean
  }>()
  const expanded = expansion?.pathname === pathname ? expansion.open : active
  const collapsed = state === "collapsed" && !isMobile

  if (!item.children.length) return null

  if (collapsed)
    return (
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <SidebarMenuButton
              variant="dashboard"
              size="lg"
              isActive={active}
              aria-label={item.title}
            />
          }
        >
          <NavigationLabel title={item.title} icon={item.icon} />
        </DropdownMenuTrigger>
        <DropdownMenuContent side="right" align="start" sideOffset={12}>
          {item.children.map((link) => (
            <DropdownMenuItem
              key={link.href}
              render={
                <Link
                  href={link.href}
                  aria-current={activeLink === link ? "page" : undefined}
                />
              }
            >
              {link.title}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    )

  return (
    <Collapsible
      open={expanded}
      onOpenChange={(open) => setExpansion({ pathname, open })}
    >
      <CollapsibleTrigger
        render={
          <SidebarMenuButton variant="dashboard" size="lg" isActive={active} />
        }
      >
        <NavigationLabel title={item.title} icon={item.icon} />
        <ChevronDownIcon
          aria-hidden="true"
          className={`transition-transform duration-150 motion-reduce:transition-none ${expanded ? "rotate-180" : ""}`}
        />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <SidebarMenuSub>
          {item.children.map((link) => (
            <SidebarMenuSubItem key={link.href}>
              <SidebarMenuSubButton
                variant="dashboard"
                isActive={activeLink === link}
                render={
                  <Link
                    href={link.href}
                    aria-current={activeLink === link ? "page" : undefined}
                    onClick={() => setOpenMobile(false)}
                  />
                }
              >
                <span>{link.title}</span>
              </SidebarMenuSubButton>
            </SidebarMenuSubItem>
          ))}
        </SidebarMenuSub>
      </CollapsibleContent>
    </Collapsible>
  )
}

/** Renders app-supplied navigation; callers can filter the items before rendering when permissions are introduced. */
export function DashboardNavigation<T extends string>({
  items,
  label = "Main navigation",
}: DashboardNavigationProps<T>) {
  const pathname = usePathname()
  const { setOpenMobile } = useSidebar()
  return (
    <nav aria-label={label}>
      <SidebarGroup>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              {item.children ? (
                <NavigationGroup item={item} />
              ) : (
                <SidebarMenuButton
                  variant="dashboard"
                  size="lg"
                  isActive={isCurrentPath(pathname, item)}
                  tooltip={item.title}
                  render={
                    <Link
                      aria-label={item.title}
                      href={item.href}
                      aria-current={
                        isCurrentPath(pathname, item) ? "page" : undefined
                      }
                      onClick={() => setOpenMobile(false)}
                    />
                  }
                >
                  <NavigationLabel title={item.title} icon={item.icon} />
                </SidebarMenuButton>
              )}
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroup>
    </nav>
  )
}
