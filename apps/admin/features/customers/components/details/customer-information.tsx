"use client"

import { formatCurrency, formatDate, formatNumber } from "@vaad/lib"
import { Avatar, AvatarFallback } from "@vaad/ui/components/avatar"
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
import { getInitials } from "@vaad/ui/lib/utils"

import { customerStatusDefinitions } from "../../constants/status"
import type { CustomerDetails } from "../../types"

export function CustomerProfile({ customer }: { customer: CustomerDetails }) {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <Avatar size="xl">
        <AvatarFallback tone="success">
          {getInitials(customer.name ?? "", "—")}
        </AvatarFallback>
      </Avatar>
      <h2 className="font-semibold">{customer.name || "—"}</h2>
      <StatusBadge
        status={customer.status}
        definitions={customerStatusDefinitions}
      />
    </div>
  )
}

export function CustomerInformation({
  customer,
}: {
  customer: CustomerDetails
}) {
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Customer information" />
      <DashboardSectionContent>
        <DescriptionList>
          {[
            ["Email address", customer.email],
            ["Phone number", customer.phoneNumber || "—"],
            ["Date joined", formatDate(customer.dateJoined)],
            [
              "Total spend",
              formatCurrency(customer.totalSpend, {
                notation: "compact",
                maximumFractionDigits: 1,
              }),
            ],
            ["Total bookings", formatNumber(customer.totalBookings)],
            ["Active campaigns", formatNumber(customer.activeCampaigns)],
          ].map(([label, value]) => (
            <DescriptionListItem key={label}>
              <DescriptionListTerm>{label}</DescriptionListTerm>
              <DescriptionListValue>{value}</DescriptionListValue>
            </DescriptionListItem>
          ))}
        </DescriptionList>
      </DashboardSectionContent>
    </DashboardSection>
  )
}
