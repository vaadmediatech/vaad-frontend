import type { MetricComparison, PaginationParams } from "@vaad/types"

import type { AdminDateRangeFilter } from "@/types/filters"
import type { ExpensePaymentMethod } from "@/types/status"

export type ExpenseRow = {
  expenseId: string
  reference: string
  title: string
  vendor: { id: string | null; name: string } | null
  amount: number
  date: string
  paymentMethod: ExpensePaymentMethod
  hasReceipt: boolean
}

export type ExpenseStats = {
  totalExpenses: MetricComparison
  totalTransactions: MetricComparison
}

export type ExpenseFilters = AdminDateRangeFilter & {
  search?: string
  paymentMethod?: ExpensePaymentMethod
  mediaPartnerId?: string
}
export type ExpenseParams = ExpenseFilters & PaginationParams

export type CreateExpense = {
  title: string
  mediaPartnerId?: string
  vendorName?: string
  transactionDate: string
  paymentMethod: ExpensePaymentMethod
  amount: number
  paymentReference?: string
  description?: string
  receiptUrl?: string
}

export type ExpenseReceipt = {
  fileUrl: string
  name: string
  size: number
  contentType: string
  uploadedAt: string
}

export type ExpenseDetails = {
  expenseId: string
  reference: string
  title: string
  vendor: { id: string | null; name: string } | null
  amount: number
  date: string
  paymentMethod: ExpensePaymentMethod
  paymentReference: string | null
  description: string | null
  receipt: ExpenseReceiptDetails | null
  recordedBy: string | null
  createdAt: string
}

export type ExpenseReceiptDetails = {
  url: string
  name: string
  size: number
  contentType: string
  uploadedAt: string
}

export type { ExpensePaymentMethod } from "@/types/status"
