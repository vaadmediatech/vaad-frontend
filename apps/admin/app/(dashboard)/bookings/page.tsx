import { createPageMetadata } from "@vaad/seo"

import { BookingsPage } from "@/features/bookings/components/bookings-page"

export const metadata = createPageMetadata({
  title: "Bookings & Orders",
  description: "Review billboard bookings, orders, and campaign status.",
})

export default function Page() {
  return <BookingsPage />
}
