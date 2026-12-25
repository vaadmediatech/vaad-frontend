"use client"

import { useAdminProfile } from "@/features/settings/profile/hooks/queries/use-admin-profile"

export function useSettingsAccess() {
  const profile = useAdminProfile()
  const settingsPermission = profile.data?.permissions.find(
    ({ section }) => section === "SETTINGS"
  )
  const isSuperAdmin = profile.data?.superAdmin ?? false

  return {
    isPending: profile.isPending,
    isError: profile.isError,
    refetch: profile.refetch,
    canView: isSuperAdmin || !!settingsPermission,
    canManage: isSuperAdmin || settingsPermission?.access === "MANAGE",
  }
}
