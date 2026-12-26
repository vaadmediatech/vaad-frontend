import { createPageMetadata } from "@vaad/seo"
import type { Metadata } from "next"

import { PaymentScreen } from "@/features/checkout/components/booking-screens"

export const metadata: Metadata = createPageMetadata({
  title: "Verify Payment",
  description: "Confirm the payment status for your VAAD+ booking.",
  noIndex: true,
})

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ reference?: string | string[] }>
}) {
  const { reference } = await searchParams
  return (
    <PaymentScreen
      reference={typeof reference === "string" ? reference : undefined}
    />
  )
}
