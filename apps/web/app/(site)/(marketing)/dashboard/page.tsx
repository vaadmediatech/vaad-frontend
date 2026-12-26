import { createPageMetadata } from "@vaad/seo"

import { DashboardHome } from "@/features/dashboard/components/dashboard-screen"

export const metadata = createPageMetadata({
  title: "My Dashboard",
  description: "Manage your VAAD+ bookings, transactions, and watchlist.",
  noIndex: true,
})

export default function Page() {
  return <DashboardHome />
}
