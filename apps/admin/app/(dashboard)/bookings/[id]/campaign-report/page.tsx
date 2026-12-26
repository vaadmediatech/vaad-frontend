import { createPageMetadata } from "@vaad/seo"

import { CampaignReportPage } from "@/features/bookings/components/details/campaign-report/campaign-report-page"

export const metadata = createPageMetadata({
  title: "Campaign Report",
  description: "Review campaign delivery and performance reporting.",
})

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <CampaignReportPage id={id} />
}
