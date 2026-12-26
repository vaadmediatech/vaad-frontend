"use client"

import { useContext } from "react"

import { PermissionContext } from "../context/permission-context"

export function usePermission() {
  const permission = useContext(PermissionContext)

  if (!permission) {
    throw new Error("usePermission must be used within PermissionProvider.")
  }

  return permission
}
