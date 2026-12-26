import { createPageMetadata } from "@vaad/seo"

import { TransactionsScreen } from "@/features/dashboard/components/dashboard-screen"

export const metadata = createPageMetadata({
  title: "My Transactions",
  description: "Review payment activity for your VAAD+ bookings.",
  noIndex: true,
})

export default function Page() {
  return <TransactionsScreen />
}
