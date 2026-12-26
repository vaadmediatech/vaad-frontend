import { createPageMetadata } from "@vaad/seo"

import { ExplorePage } from "@/features/billboards/components/explore-page"

export const metadata = createPageMetadata({
  title: "Explore Billboards",
  description:
    "Search billboard advertising opportunities by location, media type, and availability.",
  path: "/explore",
})

export default function Page() {
  return <ExplorePage />
}
