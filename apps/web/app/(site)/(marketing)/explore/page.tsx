import type { Metadata } from "next"

import { ExplorePage } from "@/features/billboards/components/explore-page"

export const metadata: Metadata = { title: "Explore Billboards" }

export default function Page() {
  return <ExplorePage />
}
