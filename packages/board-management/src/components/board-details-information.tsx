import { daysUntilDate, formatNumber } from "@vaad/lib"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import {
  DescriptionList,
  DescriptionListItem,
  DescriptionListTerm,
  DescriptionListValue,
} from "@vaad/ui/components/description-list"
import { StatusBadge } from "@vaad/ui/components/status-badge"

import type { Board } from "../types"

function BoardAvailability({ board }: { board: Board }) {
  const status = board.status?.toLowerCase() ?? ""
  const days = daysUntilDate(board.availableDate)
  const scheduled =
    (status === "available" || status === "unavailable") &&
    days !== null &&
    days > 0

  if (scheduled)
    return (
      <span className="text-sm font-medium text-primary">
        Available in {days} {days === 1 ? "day" : "days"}
      </span>
    )

  return (
    <StatusBadge
      appearance="text"
      status={status}
      definitions={
        status === "available"
          ? { available: { label: "Available", tone: "success" } }
          : undefined
      }
    />
  )
}

export function BoardDetailsInformation({
  board,
  showPartnerId = true,
  title = "Billboard Information",
}: {
  board: Board
  showPartnerId?: boolean
  title?: string
}) {
  const fields = [
    ["Product Name", board.productType],
    ["Size", `${board.width}x${board.height} ${board.dimension}`],
    ["Media Type", board.mediaType],
    ["Format", board.format],
    ["Location", board.locationAddress],
    ["Price", `₦${formatNumber(board.price)} / Month`],
    ["Availability", <BoardAvailability key="availability" board={board} />],
    ...(showPartnerId ? [["Media Partner ID", board.partnerId] as const] : []),
  ] as const

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title={title} />
      <DashboardSectionContent>
        <DescriptionList>
          {fields.map(([label, value]) => (
            <DescriptionListItem key={label}>
              <DescriptionListTerm>{label}</DescriptionListTerm>
              <DescriptionListValue>{value || "—"}</DescriptionListValue>
            </DescriptionListItem>
          ))}
        </DescriptionList>
      </DashboardSectionContent>
    </DashboardSection>
  )
}
