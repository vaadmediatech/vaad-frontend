import type { PublicBoardDetails } from "@vaad/billboards"

import { getRelatedBoards } from "@/features/billboards/services/api/board"

import { BoardCard } from "../board-card"

export async function SimilarBoards({ board }: { board: PublicBoardDetails }) {
  let boards
  try {
    boards = await getRelatedBoards(board)
  } catch {
    return null
  }
  if (!boards.length) return null
  return (
    <section className="mt-16 lg:mt-24">
      <h2 className="text-2xl font-semibold">Similar Media You Might Like</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {boards.map((item) => (
          <BoardCard key={item._id} board={item} />
        ))}
      </div>
    </section>
  )
}
