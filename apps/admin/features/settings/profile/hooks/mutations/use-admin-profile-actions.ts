"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"

import { profileKeys } from "../../constants/queries"
import { changeAdminPassword, updateAdminProfile } from "../../services/api"
import type {
  ChangeAdminPasswordInput,
  UpdateAdminProfileInput,
} from "../../types"

export function useUpdateAdminProfile() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (input: UpdateAdminProfileInput) => updateAdminProfile(input),
    onSuccess: (profile) => {
      client.setQueryData(profileKeys.detail(), profile)
      toast.success("Profile updated.")
    },
  })
}

export function useChangeAdminPassword() {
  return useMutation({
    mutationFn: (input: ChangeAdminPasswordInput) => changeAdminPassword(input),
    onSuccess: () => toast.success("Password changed."),
  })
}
