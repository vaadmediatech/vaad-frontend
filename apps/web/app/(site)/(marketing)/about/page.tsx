import { createPageMetadata } from "@vaad/seo"

import { AboutPage } from "@/features/about/components/about-page"

export const metadata = createPageMetadata({
  title: "About VAAD+",
  description:
    "Learn how VAAD+ helps brands discover, book, and manage outdoor advertising campaigns.",
  path: "/about",
})

export default function Page() {
  return <AboutPage />
}
