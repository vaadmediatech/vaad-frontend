import { FeaturePage } from "@/components/dashboard/feature-page"
import { adminRoutes } from "@/constants/navigation"

export default function Page() {
  return (
    <FeaturePage
      title="Commission configuration"
      description="Manage booking commission settings."
      backHref={adminRoutes.settings}
    />
  )
}
