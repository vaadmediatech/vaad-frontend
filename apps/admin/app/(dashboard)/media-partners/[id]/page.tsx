import { createPageMetadata } from "@vaad/seo"

import { MediaPartnerDetails } from "@/features/media-partners/components/media-partner-details"

export const metadata = createPageMetadata({
  title: "Media Partner Details",
  description: "Review media partner profile and account information.",
})

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <MediaPartnerDetails code={id} />
}
