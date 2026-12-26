import type { LucideIcon } from "lucide-react"
import type { Route } from "next"

import type { PermissionSection } from "./constants/sections"
import type { PermissionGrant, PermissionLevel } from "./schemas/permission"

export type PermissionProfile = {
  superAdmin: boolean
  permissions: readonly PermissionGrant[]
}

export type PermissionRequirement = {
  section: PermissionSection
  access: PermissionLevel
}

export type PermissionedNavigationLink = {
  title: string
  href: Route<`/${string}`>
  exact?: boolean
  permission: PermissionRequirement | null
}

export type PermissionedNavigationItem =
  | (PermissionedNavigationLink & { icon: LucideIcon })
  | {
      title: string
      icon: LucideIcon
      children: readonly PermissionedNavigationLink[]
    }

export type PermissionedNavigation = {
  home: Pick<PermissionedNavigationLink, "href" | "permission">
  main: readonly PermissionedNavigationItem[]
  footer: readonly PermissionedNavigationItem[]
}

export type PermissionChecker = {
  can: (requirement: PermissionRequirement) => boolean
  canView: (section: PermissionSection) => boolean
  canManage: (section: PermissionSection) => boolean
}
