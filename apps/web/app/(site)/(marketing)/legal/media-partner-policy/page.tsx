import { createPageMetadata } from "@vaad/seo"

import { LegalContentPage } from "@/features/legal/components/legal-content-page"

export const metadata = createPageMetadata({
  title: "Media Partner Policy",
  description:
    "Review VAAD+ requirements and policies for media partners listing advertising inventory.",
  path: "/legal/media-partner-policy",
})

export default function Page() {
  return <LegalContentPage slug="media-partner-policy" />
}
