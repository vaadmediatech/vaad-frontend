import { createPageMetadata } from "@vaad/seo"

import { LegalContentPage } from "@/features/legal/components/legal-content-page"

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Learn how VAAD+ collects, uses, and protects personal information.",
  path: "/legal/privacy-policy",
})

export default function Page() {
  return <LegalContentPage slug="privacy-policy" />
}
