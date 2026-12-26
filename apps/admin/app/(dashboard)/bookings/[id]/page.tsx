import { createPageMetadata } from "@vaad/seo"

import { BookingDetailsPage } from "@/features/bookings/components/details/booking-details"

export const metadata = createPageMetadata({
  title: "Booking Details",
  description: "Review booking, payment, and campaign information.",
})

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <BookingDetailsPage id={id} />
}
