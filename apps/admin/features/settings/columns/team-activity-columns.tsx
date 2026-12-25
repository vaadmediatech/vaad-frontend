"use client"

import { createTableColumns } from "@vaad/ui/components/table-features"

import type { TeamActivity } from "../types"

const column = createTableColumns<TeamActivity>()
const dateTimeFormatter = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Lagos",
})

export const teamActivityColumns = column.columns([
  column.accessor("action", {
    header: "Activity",
    cell: ({ getValue }) => <span className="">{getValue()}</span>,
  }),
  column.accessor("description", {
    header: "Details",
    cell: ({ getValue }) => (
      <span className="text-muted-foreground">{getValue() || "—"}</span>
    ),
  }),
  column.accessor("createdAt", {
    header: "Date & Time",
    cell: ({ getValue }) => {
      const value = getValue()
      const date = new Date(value)
      return Number.isNaN(date.getTime()) ? (
        "—"
      ) : (
        <time dateTime={value}>{dateTimeFormatter.format(date)}</time>
      )
    },
  }),
])
