import type {
  PermissionChecker,
  PermissionedNavigationItem,
  PermissionRequirement,
} from "../types"

function canNavigateTo(
  permission: PermissionRequirement | null,
  can: PermissionChecker["can"]
) {
  return permission === null || can(permission)
}

/** Filters sidebar destinations using their explicit navigation permissions. */
export function filterNavigationByPermission(
  items: readonly PermissionedNavigationItem[],
  can: PermissionChecker["can"]
): PermissionedNavigationItem[] {
  const visible: PermissionedNavigationItem[] = []

  for (const item of items) {
    if ("children" in item) {
      const children = item.children.filter((child) =>
        canNavigateTo(child.permission, can)
      )

      if (children.length > 0) {
        visible.push({ ...item, children })
      }
    } else if (canNavigateTo(item.permission, can)) {
      visible.push(item)
    }
  }

  return visible
}
