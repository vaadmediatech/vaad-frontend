import { createPageMetadata } from "@vaad/seo"

import { WatchBoardsPage } from "@/features/watch-boards/components/watch-boards-page"

export const metadata = createPageMetadata({
  title: "Watch Billboard",
  description: "Review billboard monitoring records in VAAD Admin.",
})

export default function Page() {
  return <WatchBoardsPage />
}
