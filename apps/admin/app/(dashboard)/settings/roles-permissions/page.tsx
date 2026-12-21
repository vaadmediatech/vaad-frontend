import { FeaturePage } from "@/components/dashboard/feature-page"
import { adminRoutes } from "@/constants/navigation"

export default function Page() {
  return (
    <FeaturePage
      title="Roles & permissions"
      description="Manage roles and access permissions."
      backHref={adminRoutes.settings}
    />
  )
}
