import { createPageMetadata } from "@vaad/seo"

import { WatchlistPage } from "@/features/dashboard/watchlist/components/watchlist-page"

export const metadata = createPageMetadata({
  title: "My Watchlist",
  description: "Review billboards saved to your VAAD+ watchlist.",
  noIndex: true,
})

export default function Page() {
  return <WatchlistPage />
}
