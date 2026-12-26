"use client"

import { createContext } from "react"

import type { PermissionChecker } from "../types"

export type PermissionContextValue = PermissionChecker & {
  isPending: boolean
  isError: boolean
  refetch: () => Promise<unknown>
}

export const PermissionContext = createContext<PermissionContextValue | null>(
  null
)
