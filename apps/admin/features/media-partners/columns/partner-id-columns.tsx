"use client"

import { StatusBadge } from "@vaad/ui/components/status-badge"
import { createTableColumns } from "@vaad/ui/components/table-features"

import { PartnerIdRowActions } from "../components/partner-ids/partner-id-row-actions"
import { partnerIdStatusDefinitions } from "../constants/partner-id-status"
import type { PartnerId } from "../types"

const column = createTableColumns<PartnerId>()

export const partnerIdColumns = column.columns([
  column.accessor("code", { header: "Partner ID" }),
  column.accessor("partner", {
    id: "partnerEmail",
    header: "Partner email address",
    cell: ({ getValue }) => getValue()?.email ?? "—",
  }),
  column.accessor("boardCount", {
    header: "No. of associated boards",
  }),
  column.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => (
      <StatusBadge
        status={getValue()}
        definitions={partnerIdStatusDefinitions}
      />
    ),
  }),
  column.display({
    id: "actions",
    header: "Action",
    cell: ({ row }) => <PartnerIdRowActions partnerId={row.original} />,
  }),
])
