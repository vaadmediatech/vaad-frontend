import { createPageMetadata } from "@vaad/seo"

import { TransactionsPage } from "@/features/dashboard/transactions/components/transactions-page"

export const metadata = createPageMetadata({
  title: "My Transactions",
  description: "Review payment activity for your VAAD+ bookings.",
  noIndex: true,
})

export default function Page() {
  return <TransactionsPage />
}
