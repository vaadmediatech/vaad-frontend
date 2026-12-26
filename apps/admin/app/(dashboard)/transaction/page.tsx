import { createPageMetadata } from "@vaad/seo"

import { TransactionsPage } from "@/features/transactions/components/transactions-page"

export const metadata = createPageMetadata({
  title: "Transactions",
  description: "Review payment and transaction records across VAAD.",
})

export default function Page() {
  return <TransactionsPage />
}
