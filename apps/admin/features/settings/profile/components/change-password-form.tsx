"use client"

import { ChangePasswordForm as SharedChangePasswordForm } from "@vaad/auth/components/change-password-form"

import { useChangeAdminPassword } from "../hooks/mutations/use-admin-profile-actions"

export function ChangePasswordForm() {
  const mutation = useChangeAdminPassword()
  return (
    <SharedChangePasswordForm
      pending={mutation.isPending}
      onSubmit={(values) => mutation.mutateAsync(values)}
    />
  )
}
