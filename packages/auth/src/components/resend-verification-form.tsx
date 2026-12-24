"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Field, FieldError, FieldLabel } from "@vaad/ui/components/field"
import { Input } from "@vaad/ui/components/input"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { useId, useState } from "react"
import { Controller, useForm } from "react-hook-form"

import type { SignUpConfig } from "../api/sign-up"
import { useResendVerification } from "../hooks/use-resend-verification"
import { forgotPasswordSchema } from "../schemas/forgot-password"
import type { ForgotPasswordInput } from "../types/password-recovery"
import { EmailConfirmation } from "./email-confirmation"

export function ResendVerificationForm({
  config,
  email = "",
  onBack,
}: {
  config: SignUpConfig
  email?: string
  onBack?: () => void
}) {
  const id = useId()
  const [sentEmail, setSentEmail] = useState<string>()
  const resend = useResendVerification(config)
  const form = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email },
  })
  if (sentEmail)
    return (
      <EmailConfirmation
        email={sentEmail}
        purpose="verification"
        pending={resend.isPending}
        onResend={(onSuccess) =>
          resend.mutate({ email: sentEmail }, { onSuccess })
        }
      />
    )
  return (
    <form
      noValidate
      onSubmit={form.handleSubmit((values) =>
        resend.mutate(values, { onSuccess: () => setSentEmail(values.email) })
      )}
      className="mt-6 text-left"
    >
      {onBack && (
        <p className="mb-4 text-sm text-muted-foreground">
          Verify your email before logging in. Request a new verification link
          below.
        </p>
      )}
      <Controller
        name="email"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={id}>Email address</FieldLabel>
            <Input
              {...field}
              id={id}
              type="email"
              autoComplete="email"
              disabled={resend.isPending}
              aria-invalid={fieldState.invalid}
              aria-describedby={fieldState.invalid ? `${id}-error` : undefined}
            />
            {fieldState.invalid && (
              <FieldError id={`${id}-error`} errors={[fieldState.error]} />
            )}
          </Field>
        )}
      />
      <LoadingButton
        type="submit"
        pending={resend.isPending}
        className="mt-6 w-full"
        loadingText="Sending link…"
      >
        Send a verification link
      </LoadingButton>
      {onBack && (
        <button
          type="button"
          className="mt-4 text-sm text-primary underline"
          onClick={onBack}
        >
          Back to login
        </button>
      )}
    </form>
  )
}
