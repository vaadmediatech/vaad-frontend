"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import { registrationQueryKeys } from "../../constants/queries"
import { saveContacts } from "../../services/api"
import type { PartnerContactsPatch } from "../../types"

export function useSaveContacts() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: PartnerContactsPatch) => saveContacts(payload),
    onSuccess: (registration) =>
      queryClient.setQueryData(registrationQueryKeys.current, registration),
  })
}
