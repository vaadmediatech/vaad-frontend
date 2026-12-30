import { createPageMetadata } from "@vaad/seo"

import { CustomerDashboardPage } from "@/features/dashboard/overview/components/customer-dashboard-page"

export const metadata = createPageMetadata({
  title: "My Dashboard",
  description: "Manage your VAAD+ bookings, transactions, and watchlist.",
  noIndex: true,
})

export default function Page() {
  return <CustomerDashboardPage />
}
