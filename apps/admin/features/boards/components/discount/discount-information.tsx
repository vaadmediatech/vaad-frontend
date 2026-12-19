import { formatNumber } from "@vaad/lib"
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

import { DiscountStatusBadge } from "@/features/boards/columns/discount-columns"
import { formatDiscountDate } from "@/features/boards/lib/format-discount-date"
import type { Discount } from "@/features/boards/types"

export function DiscountInformation({ discount }: { discount: Discount }) {
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Discount information" />
      <DashboardSectionContent>
        <DescriptionList>
          <DescriptionListItem>
            <DescriptionListTerm>Discount name</DescriptionListTerm>
            <DescriptionListValue>{discount.name || "—"}</DescriptionListValue>
          </DescriptionListItem>
          <DescriptionListItem>
            <DescriptionListTerm>Duration</DescriptionListTerm>
            <DescriptionListValue>
              {formatDiscountDate(discount.startsAt)} –{" "}
              {formatDiscountDate(discount.endsAt)}
            </DescriptionListValue>
          </DescriptionListItem>
          <DescriptionListItem>
            <DescriptionListTerm>Discount type</DescriptionListTerm>
            <DescriptionListValue>
              {discount.type === "PERCENTAGE" ? "Percentage" : "Fixed amount"}
            </DescriptionListValue>
          </DescriptionListItem>
          <DescriptionListItem>
            <DescriptionListTerm>Discount value</DescriptionListTerm>
            <DescriptionListValue>
              {discount.type === "PERCENTAGE"
                ? `${formatNumber(discount.value)}%`
                : `₦${formatNumber(discount.value)}`}
            </DescriptionListValue>
          </DescriptionListItem>
          <DescriptionListItem>
            <DescriptionListTerm>Discounted boards</DescriptionListTerm>
            <DescriptionListValue>
              {discount.appliesToAllBoards
                ? "All boards"
                : discount.targets
                    ?.map((target) => target.productType)
                    .join(", ") || "—"}
            </DescriptionListValue>
          </DescriptionListItem>
          <DescriptionListItem>
            <DescriptionListTerm>Discount status</DescriptionListTerm>
            <DescriptionListValue>
              <DiscountStatusBadge status={discount.status} />
            </DescriptionListValue>
          </DescriptionListItem>
        </DescriptionList>
      </DashboardSectionContent>
    </DashboardSection>
  )
}
