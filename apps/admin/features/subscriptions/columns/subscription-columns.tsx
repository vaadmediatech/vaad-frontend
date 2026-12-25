"use client"

import { formatDate } from "@vaad/lib"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { createTableColumns } from "@vaad/ui/components/table-features"

import { DeleteSubscriberAction } from "../components/delete-subscriber-action"
import { subscriptionStatusDefinitions } from "../constants/status"
import type { Subscriber } from "../types"

const column = createTableColumns<Subscriber>()

export const subscriptionColumns = column.columns([
  column.accessor("email", { header: "Email address" }),
  column.accessor("dateSubscribed", {
    header: "Date subscribed",
    cell: ({ getValue }) => formatDate(getValue()),
  }),
  column.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => (
      <StatusBadge
        status={getValue()}
        definitions={subscriptionStatusDefinitions}
      />
    ),
  }),
  column.display({
    id: "action",
    header: "Action",
    cell: ({ row }) => <DeleteSubscriberAction subscriber={row.original} />,
  }),
])
