"use client"

import { parseAsString, useQueryStates } from "nuqs"

export function useTransactionFilters() {
  return useQueryStates(
    {
      transactionFrom: parseAsString,
      transactionTo: parseAsString,
    },
    { history: "replace", shallow: true }
  )
}
