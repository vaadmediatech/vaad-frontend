import type { MetricComparison, PaginationParams } from "@vaad/types"

export type ExpensePaymentMethod =
  "BANK_TRANSFER" | "CASH" | "CARD" | "CHEQUE" | "POS" | "OTHER"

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

export type ExpenseFilters = {
  search?: string
  paymentMethod?: ExpensePaymentMethod
  mediaPartnerId?: string
  range?: "all" | "last7days" | "last30days"
  from?: string
  to?: string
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
