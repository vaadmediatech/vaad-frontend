import { createPageMetadata } from "@vaad/seo"

import { DashboardNotificationsPage } from "@/features/dashboard/components/dashboard-notifications"

export const metadata = createPageMetadata({
  title: "Notifications",
  description: "Review updates about your VAAD+ account and bookings.",
  noIndex: true,
})

export default function Page() {
  return <DashboardNotificationsPage />
}
