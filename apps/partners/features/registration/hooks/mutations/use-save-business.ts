"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import { registrationQueryKeys } from "../../constants/queries"
import { saveBusiness } from "../../services/api"
import type { PartnerBusinessPatch } from "../../types"

export function useSaveBusiness() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: PartnerBusinessPatch) => saveBusiness(payload),
    onSuccess: (registration) =>
      queryClient.setQueryData(registrationQueryKeys.current, registration),
  })
}
