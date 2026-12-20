"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"

import { expenseKeys } from "../../constants/queries"
import { createExpense, deleteExpense } from "../../services/api"

export function useExpenseActions() {
  const client = useQueryClient()
  const onSuccess = () => {
    void client.invalidateQueries({ queryKey: expenseKeys.all })
  }
  return {
    create: useMutation({
      mutationFn: createExpense,
      onSuccess: () => {
        onSuccess()
        toast.success("Expense recorded")
      },
    }),
    remove: useMutation({
      mutationFn: deleteExpense,
      onSuccess: () => {
        onSuccess()
        toast.success("Expense deleted")
      },
    }),
  }
}
