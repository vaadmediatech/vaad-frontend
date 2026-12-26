import { createPageMetadata } from "@vaad/seo"

import { ExpensesPage } from "@/features/expenses/components/expenses-page"

export const metadata = createPageMetadata({
  title: "Expenses",
  description: "Review expense records and financial activity in VAAD Admin.",
})

export default function Page() {
  return <ExpensesPage />
}
