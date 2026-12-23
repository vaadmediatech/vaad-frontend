import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { SavedBookingScreen } from "@/features/checkout/components/booking-screens"
import { orderIdSchema } from "@/features/checkout/schemas/checkout"

export const metadata: Metadata = { title: "Booking saved" }

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  if (!orderIdSchema.safeParse(id).success) notFound()
  return (
      <SavedBookingScreen id={id} />
  )
}
