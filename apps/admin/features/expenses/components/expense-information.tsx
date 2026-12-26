import { formatCurrency, formatDate, formatDateTime } from "@vaad/lib"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import {
  DescriptionList,
  DescriptionListItem,
  DescriptionListTerm,
  DescriptionListValue,
} from "@vaad/ui/components/description-list"

import { expenseMethodLabels } from "../constants/payment-methods"
import type { ExpenseDetails } from "../types"

export function ExpenseInformation({ expense }: { expense: ExpenseDetails }) {
  const rows = [
    ["Expense reference", expense.reference || "—"],
    ["Expense title", expense.title || "—"],
    ["Vendor", expense.vendor?.name || "—"],
    ["Amount", formatCurrency(expense.amount)],
    ["Expense date", formatDate(expense.date)],
    [
      "Payment method",
      expenseMethodLabels[expense.paymentMethod] ?? expense.paymentMethod,
    ],
    ["Payment reference", expense.paymentReference || "—"],
    ["Description", expense.description || "—"],
    ["Recorded date", formatDateTime(expense.createdAt)],
  ]

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Expense Details" />
      <DashboardSectionContent>
        <DescriptionList className="grid-cols-1 sm:grid-cols-1">
          {rows.map(([label, value]) => (
            <DescriptionListItem key={label} className="sm:grid-cols-2">
              <DescriptionListTerm>{label}</DescriptionListTerm>
              <DescriptionListValue>{value}</DescriptionListValue>
            </DescriptionListItem>
          ))}
        </DescriptionList>
      </DashboardSectionContent>
    </DashboardSection>
  )
}
