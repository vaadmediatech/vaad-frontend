import { createPageMetadata } from "@vaad/seo"

import { FeaturePage } from "@/components/dashboard/feature-page"

export const metadata = createPageMetadata({
  title: "Referrals",
  description: "Review referral activity and rewards in VAAD Admin.",
})

export default function Page() {
  return <FeaturePage title="Referrals" description="Review referrals." />
}
