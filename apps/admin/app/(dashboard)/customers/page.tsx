import { createPageMetadata } from "@vaad/seo"

import { CustomersPage } from "@/features/customers/components/customers-page"

export const metadata = createPageMetadata({
  title: "Customers",
  description: "Review and manage customer accounts in VAAD Admin.",
})

export default function Page() {
  return <CustomersPage />
}
