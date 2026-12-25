import { FeaturePage } from "@/components/dashboard/feature-page"
import { adminRoutes } from "@/constants/navigation"
import { CheckoutFeesPage } from "@/features/settings/checkout-fees/components/checkout-fees-page"

export default function Page() {
  return (
    <FeaturePage
      title="Payment & Checkout Fees"
      description="Configure payment and checkout fees."
      backHref={adminRoutes.settings}
    >
      <CheckoutFeesPage />
    </FeaturePage>
  )
}
