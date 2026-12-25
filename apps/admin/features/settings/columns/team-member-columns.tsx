"use client"

import { formatDate } from "@vaad/lib"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { createTableColumns } from "@vaad/ui/components/table-features"
import { ViewButton } from "@vaad/ui/components/view-button"
import Link from "next/link"

import { teamMemberStatusDefinitions } from "../constants/team-member-status"
import type { TeamMember } from "../types"

const column = createTableColumns<TeamMember>()

export const teamMemberColumns = column.columns([
  column.accessor("firstName", {
    header: "Name",
    cell: ({ row }) => (
      <Link
        className="font-medium text-primary hover:underline"
        href={`/settings/team-members/${encodeURIComponent(row.original.id)}`}
      >
        {row.original.firstName} {row.original.lastName}
      </Link>
    ),
  }),
  column.accessor("email", { header: "Email" }),
  column.accessor("role", {
    header: "Role",
    cell: ({ getValue }) => getValue().name,
  }),
  column.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => (
      <StatusBadge
        status={getValue()}
        definitions={teamMemberStatusDefinitions}
      />
    ),
  }),
  column.accessor("dateAdded", {
    header: "Date added",
    cell: ({ getValue }) => formatDate(getValue()),
  }),
  column.display({
    id: "action",
    header: "Action",
    cell: ({ row }) => (
      <ViewButton
        nativeButton={false}
        render={
          <Link
            href={`/settings/team-members/${encodeURIComponent(row.original.id)}`}
          />
        }
        aria-label={`View ${row.original.firstName} ${row.original.lastName}`}
      />
    ),
  }),
])
