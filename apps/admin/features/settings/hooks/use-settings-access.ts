"use client"

import { permissionSections } from "@/features/permission/constants/sections"
import { usePermission } from "@/features/permission/hooks/use-permission"

export function useSettingsAccess() {
  const permission = usePermission()

  return {
    isPending: permission.isPending,
    isError: permission.isError,
    refetch: permission.refetch,
    canView: permission.canView(permissionSections.settings),
    canManage: permission.canManage(permissionSections.settings),
  }
}
