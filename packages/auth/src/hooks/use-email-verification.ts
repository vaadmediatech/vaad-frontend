"use client"

import { useQuery } from "@tanstack/react-query"
import type { Route } from "next"
import { signIn } from "next-auth/react"
import { parseAsString, useQueryState } from "nuqs"

import { authKeys } from "../constants/query-keys"
import { authTokenSchema } from "../lib/auth-link"
import { SignInFailure } from "../lib/sign-in-error"

/** Shares the single-use exchange across overlapping mounts; retries are explicit. */
export function useEmailVerification(destination: Route) {
  const [value] = useQueryState("token", parseAsString)
  const token = authTokenSchema.safeParse(value)
  const query = useQuery({
    queryKey: authKeys.verification(value),
    enabled: token.success,
    staleTime: Infinity,
    gcTime: 60_000,
    retry: false,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    async queryFn() {
      if (!token.success) throw new SignInFailure("invalid_link")
      const result = await signIn("email-verification", {
        token: token.data,
        redirect: false,
        redirectTo: destination,
      })
      if (!result || result.error) throw new SignInFailure(result?.code)
      return true
    },
  })
  return { ...query, invalidToken: !token.success }
}
