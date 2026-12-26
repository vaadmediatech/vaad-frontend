import { createPageMetadata } from "@vaad/seo"

import { CommissionConfigurationPage } from "@/features/settings/commission/components/commission-configuration-page"

export const metadata = createPageMetadata({
  title: "Commission Configuration",
  description: "Configure commission rules for VAAD transactions.",
})

export default function Page() {
  return <CommissionConfigurationPage />
}
