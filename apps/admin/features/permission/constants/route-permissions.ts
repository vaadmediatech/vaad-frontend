import { adminNavigation } from "@/constants/navigation"

import type {
  PermissionedNavigationLink,
  PermissionRequirement,
} from "../types"
import { permissionSections } from "./sections"

type RoutePermissionRule = {
  path: string
  permission: PermissionRequirement | null
}

const navigationLinks: PermissionedNavigationLink[] = []

const homeLink: PermissionedNavigationLink = {
  title: "Dashboard",
  ...adminNavigation.home,
}
navigationLinks.push(homeLink)

for (const item of [...adminNavigation.main, ...adminNavigation.footer]) {
  if ("children" in item) navigationLinks.push(...item.children)
  else navigationLinks.push(item)
}

// This route is a legacy redirect and has no direct sidebar destination.
const routeAliases: readonly RoutePermissionRule[] = [
  {
    path: "/payment",
    permission: { section: permissionSections.transactions, access: "VIEW" },
  },
]

function matchesRoute(pathname: string, route: string) {
  return route === "/"
    ? pathname === route
    : pathname === route || pathname.startsWith(`${route}/`)
}

/** Returns null for an explicitly unrestricted route and undefined when unmapped. */
export function getRoutePermission(
  pathname: string
): PermissionRequirement | null | undefined {
  const rules = [
    ...navigationLinks.map(({ href, permission }) => ({
      path: href,
      permission,
    })),
    ...routeAliases,
  ]

  return rules
    .filter((rule) => matchesRoute(pathname, rule.path))
    .sort((a, b) => b.path.length - a.path.length)[0]?.permission
}
