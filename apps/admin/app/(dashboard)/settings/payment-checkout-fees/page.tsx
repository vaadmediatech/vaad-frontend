import { DashboardPageHeader } from "@vaad/ui/components/dashboard"

import { adminRoutes } from "@/constants/navigation"
import { CheckoutFeesPage } from "@/features/settings/checkout-fees/components/checkout-fees-page"

export default function Page() {
  return (
    <>
      <DashboardPageHeader
        title="Payment & Checkout Fees"
        backHref={adminRoutes.settings}
      />

      <CheckoutFeesPage />
    </>
  )
}
