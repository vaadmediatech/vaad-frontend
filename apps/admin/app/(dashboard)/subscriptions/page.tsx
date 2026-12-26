import { createPageMetadata } from "@vaad/seo"

import { SubscriptionsPage } from "@/features/subscriptions/components/subscriptions-page"

export const metadata = createPageMetadata({
  title: "Subscriptions",
  description: "Review and manage VAAD platform subscriptions.",
})

export default function Page() {
  return <SubscriptionsPage />
}
