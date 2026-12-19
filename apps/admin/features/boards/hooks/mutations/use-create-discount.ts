"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import { boardsKeys } from "@/features/boards/constants/queries"
import { createDiscount } from "@/features/boards/services/api/discount"

export function useCreateDiscount() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: createDiscount,
    onSuccess: () =>
      void client.invalidateQueries({ queryKey: boardsKeys.discounts }),
  })
}
