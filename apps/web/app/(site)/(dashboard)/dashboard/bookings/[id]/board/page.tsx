import { CustomerBookingBoardPage } from "@/features/bookings/components/details/booking-board-page"

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <CustomerBookingBoardPage bookingId={id} />
}
