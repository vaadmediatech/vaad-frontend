"use client"

import { useMutation } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"

import { createSignUpApi, type SignUpConfig } from "../api/sign-up"
import { authKeys } from "../constants/query-keys"

export function useSignUp(config: SignUpConfig) {
  return useMutation({
    mutationKey: authKeys.signUp(config.audience),
    mutationFn: createSignUpApi(config).signUp,
    retry: false,
    onError: (error) => toast.error(error.message),
  })
}
