import type { PermissionChecker, PermissionProfile } from "../types"

/** Builds deterministic access checks from the signed-in admin's grants. */
export function createPermissionChecker(
  profile?: PermissionProfile
): PermissionChecker {
  function canView(section: Parameters<PermissionChecker["canView"]>[0]) {
    return (
      profile?.superAdmin === true ||
      profile?.permissions.some((grant) => grant.section === section) === true
    )
  }

  function canManage(section: Parameters<PermissionChecker["canManage"]>[0]) {
    return (
      profile?.superAdmin === true ||
      profile?.permissions.some(
        (grant) => grant.section === section && grant.access === "MANAGE"
      ) === true
    )
  }

  return {
    canView,
    canManage,
    can: ({ section, access }) =>
      access === "MANAGE" ? canManage(section) : canView(section),
  }
}
