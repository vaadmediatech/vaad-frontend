import { createPageMetadata } from "@vaad/seo"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { orderIdSchema } from "@/features/checkout/schemas/checkout"
import { DashboardBookingDetail } from "@/features/dashboard/bookings/components/details/booking-detail"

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
