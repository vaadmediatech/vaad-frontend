"use client"

import { useMutation } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"
import type { Route } from "next"
import { useRouter } from "next/navigation"
import { signIn } from "next-auth/react"

import { authKeys } from "../constants/query-keys"
import type { LoginCredentials } from "../schemas/login"

export function useLogin(redirectTo: Route) {
  const router = useRouter()
  return useMutation({
    mutationKey: authKeys.login,
    retry: false,
    async mutationFn(credentials: LoginCredentials) {
      const result = await signIn("credentials", {
        ...credentials,
        redirect: false,
        redirectTo,
      })
      if (!result || result.error) {
        throw new Error(
          "Unable to sign in. Check your email and password and try again."
        )
      }
    },
    onError(error) {
      toast.error(error.message)
    },
    onSuccess() {
      router.replace(redirectTo)
      router.refresh()
    },
  })
}
