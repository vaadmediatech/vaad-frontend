import { createPageMetadata } from "@vaad/seo"

import { NotificationsPage } from "@/components/dashboard/dashboard-notifications"

export const metadata = createPageMetadata({
  title: "Notifications",
  description: "Review recent alerts and updates in VAAD Admin.",
})

export default function Page() {
  return <NotificationsPage />
}
