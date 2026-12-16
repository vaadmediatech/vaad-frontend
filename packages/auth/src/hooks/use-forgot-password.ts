"use client"

import { useMutation } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"

import { createPasswordRecoveryApi } from "../api/password-recovery"
import { authKeys } from "../constants/query-keys"
import type { PasswordRecoveryConfig } from "../types/password-recovery"

export function useForgotPassword(config: PasswordRecoveryConfig) {
  return useMutation({
    mutationKey: authKeys.forgotPassword,
    mutationFn: createPasswordRecoveryApi(config).forgotPassword,
    retry: false,
    onError: (error) => toast.error(error.message),
  })
}
