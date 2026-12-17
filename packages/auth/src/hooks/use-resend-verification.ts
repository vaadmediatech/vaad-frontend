"use client"

import { useMutation } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"

import { createResendVerificationApi } from "../api/email-verification"
import type { SignUpConfig } from "../api/sign-up"
import { authKeys } from "../constants/query-keys"

export function useResendVerification(config: SignUpConfig) {
  return useMutation({
    mutationKey: authKeys.resendVerification(config.audience),
    mutationFn: createResendVerificationApi(config),
    retry: false,
    onError: (error) => toast.error(error.message),
  })
}
