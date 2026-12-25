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

import { useChangeAdminPassword } from "../hooks/mutations/use-admin-profile-actions"
import {
  changeAdminPasswordSchema,
  type ChangeAdminPasswordValues,
} from "../schemas/profile"

export function ChangePasswordForm() {
  const mutation = useChangeAdminPassword()
  const form = useForm<ChangeAdminPasswordValues>({
    resolver: zodResolver(changeAdminPasswordSchema),
    mode: "onChange",
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  })

  const submit = form.handleSubmit(async (values) => {
    try {
      await mutation.mutateAsync(values)
      form.reset()
    } catch {
      // Keep the entered values available for retry.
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
              />
            )}
          </FormField>

          <div className="flex flex-wrap justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              disabled={!form.formState.isDirty || mutation.isPending}
              onClick={() => form.reset()}
            >
              Cancel
            </Button>
            <LoadingButton
              type="submit"
              pending={mutation.isPending}
              disabled={!form.formState.isDirty || !form.formState.isValid}
            >
              Save
            </LoadingButton>
          </div>
        </form>
      </DashboardSectionContent>
    </DashboardSection>
  )
}
