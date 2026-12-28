"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"

import { profileQueryKeys } from "../../constants/queries"
import {
  changeCustomerPassword,
  updateCustomerProfile,
} from "../../services/api"
import type {
  ChangeCustomerPasswordInput,
  UpdateCustomerProfileInput,
} from "../../types"

export function useUpdateCustomerProfile(userId: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (input: UpdateCustomerProfileInput) =>
      updateCustomerProfile(input),
    onSuccess: (profile) => {
      client.setQueryData(profileQueryKeys.detail(userId), profile)
      toast.success("Profile updated.")
    },
  })
}

export function useChangeCustomerPassword() {
  return useMutation({
    mutationFn: (input: ChangeCustomerPasswordInput) =>
      changeCustomerPassword(input),
    onSuccess: () => toast.success("Password changed."),
    onError: () =>
      toast.error("Could not change your password. Please try again."),
  })
}
