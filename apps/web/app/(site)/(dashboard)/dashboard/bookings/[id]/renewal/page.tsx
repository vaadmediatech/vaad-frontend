import { CustomerCampaignRenewalPage } from "@/features/bookings/components/details/campaign-renewal-page"

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <CustomerCampaignRenewalPage bookingId={id} />
}
