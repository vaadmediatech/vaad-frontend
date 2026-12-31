"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import { registrationQueryKeys } from "../../constants/queries"
import { submitRegistration } from "../../services/api"

export function useSubmitRegistration() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: submitRegistration,
    onSuccess: (registration) =>
      queryClient.setQueryData(registrationQueryKeys.current, registration),
  })
}
