import { FeaturePage } from "@/components/dashboard/feature-page"
import { adminRoutes } from "@/constants/navigation"

export default function Page() {
  return (
    <FeaturePage
      title="Payment & checkout fees"
      description="Configure payment and checkout fees."
      backHref={adminRoutes.settings}
    />
  )
}
