import type { Metadata } from "next"

import { LegalContentPage } from "@/features/legal/components/legal-content-page"

export const metadata: Metadata = { title: "Privacy Policy" }

export default function Page() {
  return <LegalContentPage slug="privacy-policy" />
}
