import { FeaturePage } from "@/components/dashboard/feature-page"
import { adminRoutes } from "@/constants/navigation"

export default function Page() {
  return (
    <FeaturePage
      title="Admin profile"
      description="View and manage your admin profile."
      backHref={adminRoutes.settings}
    />
  )
}
