import { createPageMetadata } from "@vaad/seo"

import { PartnersPage } from "@/features/media-partners/components/partners-page"

export const metadata = createPageMetadata({
  title: "Media Partners",
  description: "Review and manage VAAD media partner accounts.",
})

export default function Page() {
  return <PartnersPage />
}
