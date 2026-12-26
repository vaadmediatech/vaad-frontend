import { createPageMetadata } from "@vaad/seo"

import { WatchBoardDetailsPage } from "@/features/watch-boards/components/details/watch-board-details"

export const metadata = createPageMetadata({
  title: "Watch Billboard Details",
  description: "Review the monitoring details for a billboard.",
})

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <WatchBoardDetailsPage id={id} />
}
