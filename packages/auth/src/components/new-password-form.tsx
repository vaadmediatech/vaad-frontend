"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { FieldGroup } from "@vaad/ui/components/field"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import type { Route } from "next"
import { FormProvider, useForm } from "react-hook-form"

import {
  type PasswordConfirmation,
  passwordConfirmationSchema,
} from "../schemas/password"
import { AuthFormHeader } from "./auth-form-header"
import { PasswordConfirmationFields } from "./password-confirmation-fields"

export type NewPasswordFormProps = {
  onSubmit: (password: string) => void
  pending: boolean
  disabled?: boolean
  backHref?: Route
  submitLabel?: string
  loadingText?: string
}

export function NewPasswordForm({
  onSubmit,
  pending,
  disabled = false,
  backHref,
  submitLabel = "Create Password",
  loadingText = "Creating password…",
}: NewPasswordFormProps) {
  const form = useForm<PasswordConfirmation>({
    resolver: zodResolver(passwordConfirmationSchema),
    defaultValues: { password: "", confirmPassword: "" },
  })

  return (
    <div className="w-full max-w-md">
      <AuthFormHeader
        title="Create New Password"
        description="Choose a new password for your account. Make sure it’s something secure you haven’t used before."
        backHref={backHref}
      />
      <FormProvider {...form}>
        <form
          noValidate
          onSubmit={form.handleSubmit(({ password }) => onSubmit(password))}
        >
          <FieldGroup>
            <PasswordConfirmationFields pending={pending} />
          </FieldGroup>
          <LoadingButton
            type="submit"
            className="mt-8 h-12 w-full"
            disabled={disabled}
            pending={pending}
            loadingText={loadingText}
          >
            {submitLabel}
          </LoadingButton>
        </form>
      </FormProvider>
    </div>
  )
}
