"use client"

import { useQuery } from "@tanstack/react-query"

import { expenseKeys } from "../../constants/queries"
import { getExpenseDetails } from "../../services/api"

export function useExpenseDetails(id: string) {
  return useQuery({
    queryKey: expenseKeys.detail(id),
    queryFn: () => getExpenseDetails(id),
    enabled: !!id,
  })
}
