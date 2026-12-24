import type { Metadata } from "next"

import { LegalContentPage } from "@/features/legal/components/legal-content-page"

export const metadata: Metadata = { title: "Media Partner Policy" }

export default function Page() {
  return <LegalContentPage slug="media-partner-policy" />
}
