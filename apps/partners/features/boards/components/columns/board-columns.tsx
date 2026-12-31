import { createBoardColumns } from "@vaad/board-management/components/board-columns"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import type { Route } from "next"

const statuses = {
  Approved: { label: "Approved", tone: "success" },
  Pending: { label: "Pending", tone: "warning" },
  "Changes Requested": { label: "Changes requested", tone: "warning" },
  Declined: { label: "Declined", tone: "danger" },
} as const
export const boardColumns = createBoardColumns({
  detailsHref: (id) => `/board/${encodeURIComponent(id)}` as Route,
  renderStatus: (board) => (
    <StatusBadge status={board.approvalStatus} definitions={statuses} />
  ),
})
