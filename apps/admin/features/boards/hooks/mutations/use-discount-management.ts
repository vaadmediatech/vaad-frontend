"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import { boardsKeys, discountKeys } from "@/features/boards/constants/queries"
import {
  deleteDiscount,
  duplicateDiscount,
  updateDiscount,
} from "@/features/boards/services/api/discount"

function useInvalidateDiscounts() {
  const client = useQueryClient()
  return () => {
    void client.invalidateQueries({ queryKey: discountKeys.all })
    void client.invalidateQueries({ queryKey: boardsKeys.discounts })
  }
}

export function useUpdateDiscount() {
  const invalidate = useInvalidateDiscounts()
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string
      payload: Parameters<typeof updateDiscount>[1]
    }) => updateDiscount(id, payload),
    onSuccess: invalidate,
  })
}

export function useDeleteDiscount() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: deleteDiscount,
    onSuccess: async (_result, id) => {
      const detailKey = discountKeys.detail(id)
      const boardsKey = ["discounts", "boards", id] as const
      await Promise.all([
        client.cancelQueries({ queryKey: detailKey }),
        client.cancelQueries({ queryKey: boardsKey }),
      ])
      client.removeQueries({ queryKey: detailKey })
      client.removeQueries({ queryKey: boardsKey })
      void client.invalidateQueries({ queryKey: discountKeys.lists })
      void client.invalidateQueries({ queryKey: discountKeys.stats })
      void client.invalidateQueries({ queryKey: boardsKeys.discounts })
      void client.invalidateQueries({ queryKey: ["boards", "list"] })
      void client.invalidateQueries({ queryKey: ["boards", "detail"] })
    },
  })
}

export function useDuplicateDiscount() {
  const invalidate = useInvalidateDiscounts()
  return useMutation({ mutationFn: duplicateDiscount, onSuccess: invalidate })
}

export function useChangeDiscountStatus() {
  const invalidate = useInvalidateDiscounts()
  return useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: string
      status: "ACTIVE" | "INACTIVE"
    }) => updateDiscount(id, { status }),
    onSuccess: invalidate,
  })
}
