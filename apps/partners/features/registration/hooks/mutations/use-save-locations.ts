"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import { registrationQueryKeys } from "../../constants/queries"
import { saveLocations } from "../../services/api"
import type { PartnerLocationsPatch } from "../../types"

export function useSaveLocations() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: PartnerLocationsPatch) => saveLocations(payload),
    onSuccess: (registration) =>
      queryClient.setQueryData(registrationQueryKeys.current, registration),
  })
}
