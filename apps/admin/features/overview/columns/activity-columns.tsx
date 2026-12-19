import { StatusBadge } from "@vaad/ui/components/status-badge"
import { createTableColumns } from "@vaad/ui/components/table-features"

import { ActivityDetails } from "../components/activity-details"
import type { Activity } from "../types"
import { activityDateLabel, activityStatus } from "../utils/activity-display"

const column = createTableColumns<Activity>()

export const activityColumns = column.columns([
  column.accessor("title", {
    header: "Activity",
    cell: ({ getValue }) => getValue() || "Activity",
  }),
  column.accessor("description", {
    header: "Description",
    cell: ({ row }) => (
      <div className="max-w-sm whitespace-normal">
        <p>{row.original.description || "—"}</p>
        {row.original.subDescription && (
          <p className="mt-1 text-xs text-muted-foreground">
            {row.original.subDescription}
          </p>
        )}
      </div>
    ),
  }),
  column.accessor("createdAt", {
    header: "Date",
    cell: ({ getValue }) => (
      <time dateTime={getValue() ?? undefined}>
        {activityDateLabel(getValue())}
      </time>
    ),
  }),
  column.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => (
      <StatusBadge size="sm" status={activityStatus(getValue())} />
    ),
  }),
  column.display({
    id: "action",
    header: "Action",
    cell: ({ row }) => <ActivityDetails activity={row.original} />,
  }),
])
