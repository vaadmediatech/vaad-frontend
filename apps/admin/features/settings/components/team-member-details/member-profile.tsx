"use client"

import { Avatar, AvatarFallback } from "@vaad/ui/components/avatar"
import {
  type ManageAction,
  ManageCollapsible,
} from "@vaad/ui/components/manage-collapsible"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { getInitials } from "@vaad/ui/lib/utils"

import { teamMemberStatusDefinitions } from "../../constants/team-member-status"
import type { TeamDetail } from "../../types"

export function TeamMemberProfile({
  member,
  actions,
}: {
  member: TeamDetail
  actions: ManageAction[]
}) {
  return (
    <aside className="min-w-0 rounded-lg border border-(--color-divider) bg-card p-4">
      <div className="flex flex-col items-center gap-2 text-center">
        <Avatar size="xl">
          <AvatarFallback tone="success">
            {getInitials(`${member.firstName} ${member.lastName}`.trim(), "—")}
          </AvatarFallback>
        </Avatar>
        <h2 className="font-semibold">
          {member.firstName} {member.lastName}
        </h2>
        <StatusBadge
          status={member.status}
          definitions={teamMemberStatusDefinitions}
        />
      </div>
      {!!actions.length && (
        <div className="mt-4">
          <ManageCollapsible actions={actions} />
        </div>
      )}
      {member.deactivation && (
        <p className="mt-4 rounded-lg bg-muted p-3 text-sm">
          Deactivation reason: {member.deactivation.reason}
          {member.deactivation.note ? ` — ${member.deactivation.note}` : ""}
        </p>
      )}
    </aside>
  )
}
