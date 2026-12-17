"use client"

import { useQuery } from "@tanstack/react-query"
import { useSession } from "next-auth/react"

import { restoreSession } from "../client/restore-session"
import { authKeys } from "../constants/query-keys"

/** Runs for each recovery visit, including soft navigation under an existing provider. */
export function useSessionRecovery() {
  const { status, update } = useSession()
  return useQuery({
    queryKey: authKeys.recoverSession,
    queryFn: () => restoreSession(update),
    enabled: status !== "loading",
    staleTime: Infinity,
    refetchOnMount: "always",
    gcTime: 0,
    retry: false,
    retryOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  })
}
