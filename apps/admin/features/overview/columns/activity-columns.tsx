import { StatusBadge } from "@vaad/ui/components/status-badge"
import { createTableColumns } from "@vaad/ui/components/table-features"

export type Activity = {
  id: string
  category: "bookings" | "payment" | "boards" | "other"
  activity: string
  description: string
  date: string
  status: string
}

const column = createTableColumns<Activity>()

export const activityColumns = column.columns([
  column.accessor("activity", { header: "Activity" }),
  column.accessor("description", { header: "Description" }),
  column.accessor("date", { header: "Date" }),
  column.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => <StatusBadge status={getValue()} />,
  }),
])
