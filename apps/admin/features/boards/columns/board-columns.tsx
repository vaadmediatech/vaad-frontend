import { createBoardColumns } from "@vaad/board-management/components/board-columns"

import { adminRoutes } from "@/constants/navigation"

import { BoardStatusSelect } from "../components/board/board-status-select"
export const boardColumns = createBoardColumns({
  detailsHref: adminRoutes.boardDetails,
  showPartnerId: true,
  renderStatus: (board) => <BoardStatusSelect board={board} />,
})
