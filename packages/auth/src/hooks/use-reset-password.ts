"use client"

import { useMutation } from "@tanstack/react-query"
import { ApiError } from "@vaad/api-client"
import { toast } from "@vaad/ui/components/notify"

import { createPasswordRecoveryApi } from "../api/password-recovery"
import { authKeys } from "../constants/query-keys"
import type { PasswordRecoveryConfig } from "../types/password-recovery"

export function useResetPassword(config: PasswordRecoveryConfig) {
  const mutation = useMutation({
    mutationKey: authKeys.resetPassword,
    mutationFn: createPasswordRecoveryApi(config).resetPassword,
    retry: false,
    onError(error) {
      if (!isRejectedResetToken(error)) toast.error(error.message)
    },
  })
  return { ...mutation, tokenRejected: isRejectedResetToken(mutation.error) }
}

function isRejectedResetToken(error: unknown) {
  return (
    error instanceof ApiError && [401, 403, 410].includes(error.status ?? 0)
  )
}
