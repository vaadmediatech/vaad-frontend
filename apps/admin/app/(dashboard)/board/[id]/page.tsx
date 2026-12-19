import { BoardDetailsPage } from "@/features/boards/components/board/board-details"

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <BoardDetailsPage id={id} />
}
