import { CustomerCampaignReportPage } from "@/features/dashboard/bookings/components/details/campaign-report-page"

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <CustomerCampaignReportPage bookingId={id} />
}
