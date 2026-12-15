"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Field, FieldError, FieldLabel } from "@vaad/ui/components/field"
import { Input } from "@vaad/ui/components/input"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { useId, useState } from "react"
import { Controller, useForm } from "react-hook-form"

import { useForgotPassword } from "../hooks/use-forgot-password"
import { forgotPasswordSchema } from "../schemas/forgot-password"
import type {
  ForgotPasswordFormProps,
  ForgotPasswordInput,
} from "../types/password-recovery"
import { AuthFormHeader } from "./auth-form-header"
import { PasswordResetEmailSent } from "./password-reset-email-sent"

export function ForgotPasswordForm({
  config,
  loginHref,
}: ForgotPasswordFormProps) {
  const id = useId()
  const [sentEmail, setSentEmail] = useState<string | null>(null)
  const request = useForgotPassword(config)
  const form = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  })

  if (sentEmail) {
    return (
      <PasswordResetEmailSent
        email={sentEmail}
        pending={request.isPending}
        onResend={(onSuccess) =>
          request.mutate({ email: sentEmail }, { onSuccess })
        }
      />
    )
  }

  return (
    <div className="w-full max-w-md">
      <AuthFormHeader
        title="Forgot Password?"
        description="Don’t worry, We’ve got you! Input your email below to reset your password."
        backHref={loginHref}
      />
      <form
        noValidate
        onSubmit={form.handleSubmit((values) =>
          request.mutate(values, {
            onSuccess: () => setSentEmail(values.email),
          })
        )}
      >
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={`${id}-email`} tone="muted">
                Email address
              </FieldLabel>
              <Input
                {...field}
                id={`${id}-email`}
                type="email"
                placeholder="Email address"
                autoComplete="email"
                className="h-12"
                disabled={request.isPending}
                aria-invalid={fieldState.invalid}
                aria-describedby={
                  fieldState.invalid ? `${id}-email-error` : undefined
                }
              />
              {fieldState.invalid && (
                <FieldError
                  id={`${id}-email-error`}
                  errors={[fieldState.error]}
                />
              )}
            </Field>
          )}
        />
        <LoadingButton
          type="submit"
          className="mt-8 h-12 w-full"
          pending={request.isPending}
          loadingText="Sending link…"
        >
          Reset password
        </LoadingButton>
      </form>
    </div>
  )
}
