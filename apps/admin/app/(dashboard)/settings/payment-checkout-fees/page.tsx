import { createPageMetadata } from "@vaad/seo"
import { DashboardPageHeader } from "@vaad/ui/components/dashboard"

import { adminRoutes } from "@/constants/navigation"
import { CheckoutFeesPage } from "@/features/settings/checkout-fees/components/checkout-fees-page"

export const metadata = createPageMetadata({
  title: "Payment & Checkout Fees",
  description: "Configure the payment and checkout fees applied by VAAD.",
})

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
