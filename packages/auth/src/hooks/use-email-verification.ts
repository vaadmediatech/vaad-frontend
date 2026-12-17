"use client"

import { queryOptions, useQuery } from "@tanstack/react-query"
import { signIn } from "next-auth/react"
import { parseAsString, useQueryState } from "nuqs"

import { authKeys } from "../constants/query-keys"
import { authTokenSchema } from "../lib/auth-link"
import { SignInFailure } from "../lib/sign-in-error"

/** The exchange is single-use: only an explicit user retry may repeat a failed request. */
export function getEmailVerificationOptions(value: string | null) {
  const token = authTokenSchema.safeParse(value)
  return queryOptions({
    queryKey: authKeys.verification(value),
    enabled: token.success,
    staleTime: Infinity,
    gcTime: 60_000,
    retry: false,
    retryOnMount: false,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    async queryFn() {
      if (!token.success) throw new SignInFailure("invalid_link")
      // Auth.js interprets ?error in callback URLs; keep arbitrary destination queries out of this exchange.
      const result = await signIn("email-verification", {
        token: token.data,
        redirect: false,
        redirectTo: "/",
      })
      if (!result || result.error) throw new SignInFailure(result?.code)
      return true
    },
  })
}

/** Shares the single-use exchange across overlapping mounts; retries are explicit. */
export function useEmailVerification() {
  const [value] = useQueryState("token", parseAsString)
  return {
    ...useQuery(getEmailVerificationOptions(value)),
    invalidToken: !authTokenSchema.safeParse(value).success,
  }
}
