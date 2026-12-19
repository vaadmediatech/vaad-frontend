"use client"

import { useQuery } from "@tanstack/react-query"

import { transactionKeys } from "../../constants/queries"
import { getTransactionDetails } from "../../services/api"

export function useTransactionDetails(id: string) {
  return useQuery({
    queryKey: transactionKeys.detail(id),
    queryFn: () => getTransactionDetails(id),
    enabled: !!id,
  })
}
