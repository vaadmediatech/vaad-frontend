import { createPageMetadata } from "@vaad/seo"
import type { Metadata } from "next"

import { DashboardBookings } from "@/features/checkout/components/booking-screens"

export const metadata: Metadata = createPageMetadata({
  title: "My Bookings",
  description: "Review your saved bookings and campaign orders on VAAD+.",
  noIndex: true,
})

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ order?: string | string[] }>
}) {
  const { order } = await searchParams
  return (
    <main className="mx-auto min-h-[65vh] max-w-[1600px] px-6 py-12 md:px-12 lg:px-20">
      <DashboardBookings
        orderId={typeof order === "string" ? order : undefined}
      />
    </main>
  )
}
