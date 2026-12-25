"use client"

import { formatDate } from "@vaad/lib"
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

import type { TeamMember } from "../../types"

export function TeamMemberInformation({ member }: { member: TeamMember }) {
  const details = [
    ["Email address", member.email],
    ["Role", member.role.name],
    ["Date added", member.dateAdded ? formatDate(member.dateAdded) : "—"],
    ["Last active", member.lastActive ? formatDate(member.lastActive) : "—"],
    ...(member.joinedAt ? [["Joined", formatDate(member.joinedAt)]] : []),
  ]

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Team member information" />
      <DashboardSectionContent>
        <DescriptionList className="md:grid-cols-1">
          {details.map(([label, value]) => (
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
