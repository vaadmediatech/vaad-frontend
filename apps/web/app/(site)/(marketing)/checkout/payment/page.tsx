import type { Metadata } from "next"

import { PaymentScreen } from "@/features/checkout/components/booking-screens"

export const metadata: Metadata = { title: "Verify payment" }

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
