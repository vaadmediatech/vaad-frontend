import { createPageMetadata } from "@vaad/seo"
import type { Metadata } from "next"

import { BookingsList } from "@/features/bookings/components/list/bookings-list"

export const metadata: Metadata = createPageMetadata({
  title: "My Bookings",
  description: "Review your saved bookings and campaign orders on VAAD+.",
  noIndex: true,
})

export default function Page() {
  return (
    <main>
      <BookingsList />
    </main>
  )
}
