import { CustomerCampaignRenewalPage } from "@/features/bookings/components/details/campaign-renewal-page"

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return (
    <main className="mx-auto min-h-[65vh] max-w-[1600px] px-4 py-8 md:px-12 lg:px-20">
      <CustomerCampaignRenewalPage bookingId={id} />
    </main>
  )
}
