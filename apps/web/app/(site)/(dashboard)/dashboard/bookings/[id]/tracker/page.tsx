import { CustomerCampaignTrackerPage } from "@/features/bookings/components/details/campaign-tracker-page"

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <CustomerCampaignTrackerPage bookingId={id} />
}
