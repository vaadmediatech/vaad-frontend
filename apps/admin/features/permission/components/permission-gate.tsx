"use client"

import type { ReactNode } from "react"

import { usePermission } from "../hooks/use-permission"
import type { PermissionRequirement } from "../types"

export function PermissionGate({
  children,
  fallback = null,
  requirement,
}: {
  children: ReactNode
  fallback?: ReactNode
  requirement: PermissionRequirement
}) {
  const permission = usePermission()

  if (permission.isPending || permission.isError) return fallback
  return permission.can(requirement) ? children : fallback
}
