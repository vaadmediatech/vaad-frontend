import type { ExpensePaymentMethod } from "../types"

export const expenseMethodLabels = {
  BANK_TRANSFER: "Bank transfer",
  CASH: "Cash",
  CARD: "Card",
  CHEQUE: "Cheque",
  POS: "POS",
  OTHER: "Other",
} satisfies Record<ExpensePaymentMethod, string>

export const expenseMethods = Object.entries(expenseMethodLabels).map(
  ([value, label]) => ({ value, label })
)
