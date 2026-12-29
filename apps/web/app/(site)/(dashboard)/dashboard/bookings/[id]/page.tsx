import { createPageMetadata } from "@vaad/seo"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { DashboardBookingDetail } from "@/features/bookings/components/details/booking-detail"
import { orderIdSchema } from "@/features/checkout/schemas/checkout"

export const metadata: Metadata = createPageMetadata({
  title: "Booking Details",
  description: "Review the details of your VAAD+ booking.",
  noIndex: true,
})

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  if (!orderIdSchema.safeParse(id).success) notFound()

  return <DashboardBookingDetail orderId={id} />
}
