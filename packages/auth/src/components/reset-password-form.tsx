"use client"

import { toast } from "@vaad/ui/components/notify"
import { useRouter } from "next/navigation"
import { parseAsString, useQueryState } from "nuqs"

import { useAuthDestination } from "../hooks/use-auth-destination"
import { useResetPassword } from "../hooks/use-reset-password"
import { authTokenSchema } from "../lib/auth-link"
import { isTokenExpired } from "../lib/token-expiry"
import type { ResetPasswordFormProps } from "../types/password-recovery"
import { NewPasswordForm } from "./new-password-form"
import { ResetLinkExpired } from "./reset-link-expired"

export function ResetPasswordForm({
  config,
  loginHref,
  requestLinkHref,
  tokenQueryKey = "token",
}: ResetPasswordFormProps) {
  const { authHref } = useAuthDestination()
  const router = useRouter()
  const [value] = useQueryState(tokenQueryKey, parseAsString)
  const parsedToken = authTokenSchema.safeParse(value)
  const token = parsedToken.success ? parsedToken.data : null
  const reset = useResetPassword(config)
  if (!token || isTokenExpired(token) || reset.tokenRejected) {
    return (
      <ResetLinkExpired
        requestLinkHref={authHref(requestLinkHref)}
        loginHref={authHref(loginHref)}
        missingToken={!token}
      />
    )
  }
  return (
    <NewPasswordForm
      backHref={authHref(loginHref)}
      pending={reset.isPending}
      submitLabel="Reset Password"
      loadingText="Resetting password…"
      onSubmit={(password) =>
        reset.mutate(
          { password, token },
          {
            onSuccess() {
              toast.success(
                "Your password has been reset. Sign in with your new password."
              )
              router.replace(authHref(loginHref))
            },
          }
        )
      }
    />
  )
}
