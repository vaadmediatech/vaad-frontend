import type { Metadata } from "next"

import { LegalContentPage } from "@/features/legal/components/legal-content-page"

export const metadata: Metadata = { title: "Terms & Conditions" }

export default function Page() {
  return <LegalContentPage slug="terms-and-conditions" />
}
