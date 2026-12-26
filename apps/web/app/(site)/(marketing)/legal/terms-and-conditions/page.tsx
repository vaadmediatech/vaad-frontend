import { createPageMetadata } from "@vaad/seo"

import { LegalContentPage } from "@/features/legal/components/legal-content-page"

export const metadata = createPageMetadata({
  title: "Terms and Conditions",
  description: "Read the terms that apply to use of the VAAD+ platform.",
  path: "/legal/terms-and-conditions",
})

export default function Page() {
  return <LegalContentPage slug="terms-and-conditions" />
}
