"use client"

import { ChangePasswordForm as SharedChangePasswordForm } from "@vaad/auth/components/change-password-form"

import { useChangeCustomerPassword } from "../hooks/mutations/use-customer-profile-actions"

export function ChangePasswordForm() {
  const mutation = useChangeCustomerPassword()
  return (
    <SharedChangePasswordForm
      pending={mutation.isPending}
      onSubmit={(values) =>
        mutation.mutateAsync({
          oldPassword: values.currentPassword,
          newPassword: values.newPassword,
          confirmPassword: values.confirmPassword,
        })
      }
    />
  )
}
