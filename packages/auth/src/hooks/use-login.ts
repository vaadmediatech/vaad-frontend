"use client"

import { useMutation } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"
import type { Route } from "next"
import { useRouter } from "next/navigation"
import { signIn } from "next-auth/react"

import { authKeys } from "../constants/query-keys"
import { SignInFailure } from "../lib/sign-in-error"
import type { LoginCredentials } from "../schemas/login"
import { useAuthDestination } from "./use-auth-destination"

export function useLogin(redirectTo: Route) {
  const router = useRouter()
  const { destination } = useAuthDestination(redirectTo)
  return useMutation({
    mutationKey: authKeys.login,
    retry: false,
    async mutationFn(credentials: LoginCredentials) {
      const result = await signIn("credentials", {
        ...credentials,
        redirect: false,
        redirectTo: "/",
      })
      if (!result || result.error) {
        throw new SignInFailure(result?.code)
      }
    },
    onError(error) {
      if (!(
        error instanceof SignInFailure && error.code === "verification_required"
      ))
        toast.error(error.message)
    },
    onSuccess() {
      router.replace(destination)
      router.refresh()
    },
  })
}
