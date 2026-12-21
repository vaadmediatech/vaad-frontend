import { FeaturePage } from "@/components/dashboard/feature-page"
import { adminRoutes } from "@/constants/navigation"

export default function Page() {
  return (
    <FeaturePage
      title="Team members"
      description="Manage administrators and team access."
      backHref={adminRoutes.settings}
    />
  )
}
