import { createPageMetadata } from "@vaad/seo"

import { BoardsPage } from "@/features/boards/components/board/boards-page"

export const metadata = createPageMetadata({
  title: "Boards",
  description: "Review and manage billboard inventory in VAAD Admin.",
})

export default function Page() {
  return <BoardsPage />
}
