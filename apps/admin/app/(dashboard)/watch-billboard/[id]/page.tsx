import { WatchBoardDetailsPage } from "@/features/watch-boards/components/details/watch-board-details"

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <WatchBoardDetailsPage id={id} />
}
