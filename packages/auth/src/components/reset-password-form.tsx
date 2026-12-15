"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@vaad/ui/components/field"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { toast } from "@vaad/ui/components/notify"
import { PasswordInput } from "@vaad/ui/components/password-input"
import { useRouter } from "next/navigation"
import { parseAsString, useQueryState } from "nuqs"
import { useId } from "react"
import { Controller, useForm } from "react-hook-form"

import { useResetPassword } from "../hooks/use-reset-password"
import { isTokenExpired } from "../lib/token-expiry"
import {
  type PasswordConfirmation,
  passwordConfirmationSchema,
} from "../schemas/password"
import type { ResetPasswordFormProps } from "../types/password-recovery"
import { AuthFormHeader } from "./auth-form-header"
import { ResetLinkExpired } from "./reset-link-expired"

export function ResetPasswordForm({
  config,
  loginHref,
  requestLinkHref,
  tokenQueryKey = "token",
}: ResetPasswordFormProps) {
  const id = useId()
  const router = useRouter()
  const [token] = useQueryState(tokenQueryKey, parseAsString)
  const reset = useResetPassword(config)
  const form = useForm<PasswordConfirmation>({
    resolver: zodResolver(passwordConfirmationSchema),
    defaultValues: { password: "", confirmPassword: "" },
  })

  if (!token || isTokenExpired(token) || reset.tokenRejected) {
    return (
      <ResetLinkExpired
        requestLinkHref={requestLinkHref}
        loginHref={loginHref}
        missingToken={!token}
      />
    )
  }

  return (
    <div className="w-full max-w-md">
      <AuthFormHeader
        title="Create New Password"
        description="Choose a new password for your account. Make sure it’s something secure you haven’t used before."
        backHref={loginHref}
      />
      <form
        noValidate
        onSubmit={form.handleSubmit(({ password }) =>
          reset.mutate(
            { password, token },
            {
              onSuccess() {
                toast.success(
                  "Your password has been reset. Sign in with your new password."
                )
                router.replace(loginHref)
              },
            }
          )
        )}
      >
        <FieldGroup>
          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`${id}-password`} tone="muted">
                  New Password
                </FieldLabel>
                <PasswordInput
                  {...field}
                  id={`${id}-password`}
                  placeholder="New password"
                  autoComplete="new-password"
                  className="h-12"
                  disabled={reset.isPending}
                  aria-invalid={fieldState.invalid}
                  aria-describedby={
                    fieldState.invalid ? `${id}-password-error` : undefined
                  }
                />
                {fieldState.invalid && (
                  <FieldError
                    id={`${id}-password-error`}
                    errors={[fieldState.error]}
                  />
                )}
              </Field>
            )}
          />
          <Controller
            name="confirmPassword"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`${id}-confirm`} tone="muted">
                  Confirm Password
                </FieldLabel>
                <PasswordInput
                  {...field}
                  id={`${id}-confirm`}
                  placeholder="Confirm password"
                  autoComplete="new-password"
                  className="h-12"
                  disabled={reset.isPending}
                  aria-invalid={fieldState.invalid}
                  aria-describedby={
                    fieldState.invalid ? `${id}-confirm-error` : undefined
                  }
                />
                {fieldState.invalid && (
                  <FieldError
                    id={`${id}-confirm-error`}
                    errors={[fieldState.error]}
                  />
                )}
              </Field>
            )}
          />
        </FieldGroup>
        <LoadingButton
          type="submit"
          className="mt-8 h-12 w-full"
          pending={reset.isPending}
          loadingText="Resetting password…"
        >
          Reset Password
        </LoadingButton>
      </form>
    </div>
  )
}
