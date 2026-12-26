import { createPageMetadata } from "@vaad/seo"

import { CreateBoardForm } from "@/features/boards/components/board/create-board-form"

export const metadata = createPageMetadata({
  title: "Add Board",
  description: "Create a billboard listing in VAAD Admin.",
})

export default function CreateBoardPage() {
  return <CreateBoardForm />
}
