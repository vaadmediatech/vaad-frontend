import { createPageMetadata } from "@vaad/seo"

import { BoardDetailsPage } from "@/features/boards/components/board/details/board-details"

export const metadata = createPageMetadata({
  title: "Board Details",
  description: "Review billboard listing details and availability.",
})

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <BoardDetailsPage id={id} />
}
