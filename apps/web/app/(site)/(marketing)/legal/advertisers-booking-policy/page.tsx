import type { Metadata } from "next"

import { LegalContentPage } from "@/features/legal/components/legal-content-page"

export const metadata: Metadata = { title: "Advertisers Booking Policy" }

export default function Page() {
  return <LegalContentPage slug="advertisers-booking-policy" />
}
