"use client"

import { useQuery } from "@tanstack/react-query"

import { expenseKeys } from "../../constants/queries"
import { getExpenses, getExpenseStats } from "../../services/api"
import type { ExpenseParams } from "../../types"

export function useExpenses(params: ExpenseParams) {
  return useQuery({
    queryKey: expenseKeys.list(params),
    queryFn: () => getExpenses(params),
  })
}

export function useExpenseStats() {
  return useQuery({ queryKey: expenseKeys.stats, queryFn: getExpenseStats })
}
