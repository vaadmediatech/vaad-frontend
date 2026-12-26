"use client"

import { type ReactNode, useMemo } from "react"

import { PermissionContext } from "../context/permission-context"
import { createPermissionChecker } from "../lib/create-permission-checker"
import type { PermissionProfile } from "../types"

export function PermissionProvider({
  children,
  profile,
  isPending,
  isError,
  refetch,
}: {
  children: ReactNode
  profile?: PermissionProfile
  isPending: boolean
  isError: boolean
  refetch: () => Promise<unknown>
}) {
  const checker = useMemo(() => createPermissionChecker(profile), [profile])
  const value = useMemo(
    () => ({ ...checker, isPending, isError, refetch }),
    [checker, isPending, isError, refetch]
  )

  return (
    <PermissionContext.Provider value={value}>
      {children}
    </PermissionContext.Provider>
  )
}
