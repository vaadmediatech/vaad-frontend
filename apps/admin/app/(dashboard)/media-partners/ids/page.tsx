import { createPageMetadata } from "@vaad/seo"

import { PartnerIdsPage } from "@/features/media-partners/components/partner-ids/partner-ids-page"

export const metadata = createPageMetadata({
  title: "Media Partner IDs",
  description: "Manage identifiers assigned to VAAD media partners.",
})

export default function Page() {
  return <PartnerIdsPage />
}
