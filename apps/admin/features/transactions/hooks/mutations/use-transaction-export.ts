"use client"

import { useMutation } from "@tanstack/react-query"

import { transactionMutationKeys } from "../../constants/queries"
import { exportTransactions } from "../../services/api"

export function useTransactionExport() {
  return useMutation({
    mutationKey: transactionMutationKeys.export,
    mutationFn: exportTransactions,
  })
}
