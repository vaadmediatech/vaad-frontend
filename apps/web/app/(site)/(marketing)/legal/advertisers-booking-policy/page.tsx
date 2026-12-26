import { createPageMetadata } from "@vaad/seo"

import { LegalContentPage } from "@/features/legal/components/legal-content-page"

export const metadata = createPageMetadata({
  title: "Advertiser Booking Policy",
  description:
    "Read the booking, payment, cancellation, and campaign policies for VAAD+ advertisers.",
  path: "/legal/advertisers-booking-policy",
})

export default function Page() {
  return <LegalContentPage slug="advertisers-booking-policy" />
}
