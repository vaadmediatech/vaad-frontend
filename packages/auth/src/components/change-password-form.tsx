"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@vaad/ui/components/button"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import { FormField } from "@vaad/ui/components/form-field"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { PasswordInput } from "@vaad/ui/components/password-input"
import { useForm } from "react-hook-form"

import {
  changePasswordSchema,
  type ChangePasswordValues,
} from "../schemas/password"

export type ChangePasswordFormProps = {
  onSubmit?: (values: ChangePasswordValues) => Promise<void>
  pending?: boolean
}

/** Shared account password form; apps provide their own account mutation. */
export function ChangePasswordForm({
  onSubmit,
  pending = false,
}: ChangePasswordFormProps) {
  const form = useForm<ChangePasswordValues>({
    resolver: zodResolver(changePasswordSchema),
    mode: "onChange",
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  })

  const submit = form.handleSubmit(async (values) => {
    if (!onSubmit) return
    try {
      await onSubmit(values)
      form.reset()
    } catch {
      // Preserve the entered values so the user can retry.
    }
  })

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Password & Security" />
      <DashboardSectionContent>
        <form noValidate onSubmit={submit} className="space-y-4">
          <h3 className="text-sm font-semibold">Change Password</h3>
          <FormField
            label="Old password"
            error={form.formState.errors.currentPassword?.message}
          >
            {(id) => (
              <PasswordInput
                id={id}
                autoComplete="current-password"
                {...form.register("currentPassword")}
                aria-invalid={!!form.formState.errors.currentPassword}
                disabled={pending}
              />
            )}
          </FormField>
          <FormField
            label="New password"
            error={form.formState.errors.newPassword?.message}
          >
            {(id) => (
              <PasswordInput
                id={id}
                autoComplete="new-password"
                {...form.register("newPassword")}
                aria-invalid={!!form.formState.errors.newPassword}
                disabled={pending}
              />
            )}
          </FormField>
          <FormField
            label="Confirm password"
            error={form.formState.errors.confirmPassword?.message}
          >
            {(id) => (
              <PasswordInput
                id={id}
                autoComplete="new-password"
                {...form.register("confirmPassword")}
                aria-invalid={!!form.formState.errors.confirmPassword}
                disabled={pending}
              />
            )}
          </FormField>

          <div className="flex flex-wrap justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              disabled={!form.formState.isDirty || pending}
              onClick={() => form.reset()}
            >
              Cancel
            </Button>
            <LoadingButton
              type="submit"
              pending={pending}
              disabled={
                !onSubmit || !form.formState.isDirty || !form.formState.isValid
              }
            >
              Save
            </LoadingButton>
          </div>
        </form>
      </DashboardSectionContent>
    </DashboardSection>
  )
}
