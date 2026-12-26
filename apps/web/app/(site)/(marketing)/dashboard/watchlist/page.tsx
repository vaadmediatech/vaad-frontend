import { createPageMetadata } from "@vaad/seo"

import { WatchlistScreen } from "@/features/dashboard/components/dashboard-screen"

export const metadata = createPageMetadata({
  title: "My Watchlist",
  description: "Review billboards saved to your VAAD+ watchlist.",
  noIndex: true,
})

export default function Page() {
  return <WatchlistScreen />
}
