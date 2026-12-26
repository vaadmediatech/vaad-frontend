import { createPageMetadata } from "@vaad/seo"

import { Overview } from "@/features/overview/components/overview"

export const metadata = createPageMetadata({
  title: "Dashboard",
  description: "View VAAD platform activity and performance at a glance.",
})

export default function DashboardPage() {
  return <Overview />
}
