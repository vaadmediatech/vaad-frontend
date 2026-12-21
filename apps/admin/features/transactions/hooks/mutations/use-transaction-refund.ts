"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import {
  transactionKeys,
  transactionMutationKeys,
} from "../../constants/queries"
import { refundTransaction } from "../../services/api"

export function useTransactionRefund(id: string) {
  const client = useQueryClient()

  return useMutation({
    mutationKey: transactionMutationKeys.refund(id),
    mutationFn: (amount?: number) => refundTransaction(id, { amount }),
    onSuccess: (updated) => {
      client.setQueryData(transactionKeys.detail(id), updated)
      void client.invalidateQueries({ queryKey: transactionKeys.lists })
      void client.invalidateQueries({ queryKey: transactionKeys.stats })
    },
  })
}
