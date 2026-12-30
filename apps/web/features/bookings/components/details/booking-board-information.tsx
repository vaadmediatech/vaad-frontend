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

import type { CustomerBookingDetails } from "../../types"

type BookingBoard = CustomerBookingDetails["billboard"]

export function BookingBoardInformation({ board }: { board: BookingBoard }) {
  const details = [
    ["Product name", board.productName],
    ["Size", board.size],
    ["Media type", board.mediaType],
    ["Location", board.location],
  ] as const

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Billboard information" />
      <DashboardSectionContent>
        <DescriptionList>
          {details.map(([label, value]) => (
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
