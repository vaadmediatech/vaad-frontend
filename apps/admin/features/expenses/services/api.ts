import type { UploadFileRequest } from "@vaad/hooks"
import type { PaginatedResponse } from "@vaad/types"

import { apiClient } from "@/lib/api"

import type {
  CreateExpense,
  ExpenseDetails,
  ExpenseParams,
  ExpenseReceipt,
  ExpenseRow,
  ExpenseStats,
} from "../types"
import { expenseEndpoints } from "./endpoints/expense"

export async function getExpenses(params: ExpenseParams) {
  return (
    await apiClient.get<PaginatedResponse<ExpenseRow>>(expenseEndpoints.list, {
      params,
    })
  ).data
}

export async function getExpenseStats() {
  return (await apiClient.get<ExpenseStats>(expenseEndpoints.stats)).data
}

export async function getExpenseDetails(id: string) {
  return (await apiClient.get<ExpenseDetails>(expenseEndpoints.detail(id))).data
}

export async function createExpense(input: CreateExpense) {
  return (await apiClient.post<ExpenseRow>(expenseEndpoints.list, input)).data
}

export async function deleteExpense(id: string) {
  await apiClient.delete(expenseEndpoints.detail(id))
}

export const uploadExpenseReceipt: UploadFileRequest = async (
  file,
  signal,
  onProgress
) => {
  const body = new FormData()
  body.append("file", file)
  const { data } = await apiClient.post<ExpenseReceipt>(
    expenseEndpoints.receipts,
    body,
    {
      signal,
      onUploadProgress: (event) => {
        if (event.total)
          onProgress(Math.round((event.loaded * 100) / event.total))
      },
    }
  )
  if (!data.fileUrl)
    throw new Error("The receipt upload did not return a file URL.")
  return data.fileUrl
}
