import { CampaignReportPage } from "@/features/bookings/components/details/campaign-report/campaign-report-page"

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <CampaignReportPage id={id} />
}
