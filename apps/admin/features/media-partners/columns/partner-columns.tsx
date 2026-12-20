"use client"

import { formatDate } from "@vaad/lib"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { createTableColumns } from "@vaad/ui/components/table-features"
import { ViewButton } from "@vaad/ui/components/view-button"
import Link from "next/link"

import { adminRoutes } from "@/constants/navigation"

import { partnerStatusDefinitions } from "../constants/status"
import type { PartnerRow } from "../types"

const column = createTableColumns<PartnerRow>()
export const partnerColumns = column.columns([
  column.accessor("mediaPartner", {
    header: "Media partner",
    cell: ({ getValue }) => getValue() || "—",
  }),
  column.accessor("partnerCode", {
    header: "Partner ID",
    cell: ({ getValue }) => getValue() || "—",
  }),
  column.accessor("primaryContact", {
    header: "Primary contact person",
    cell: ({ getValue }) => getValue() || "—",
  }),
  column.accessor("dateJoined", {
    header: "Date joined",
    cell: ({ getValue }) => formatDate(getValue()),
  }),
  column.accessor("boardCount", { header: "No. of boards" }),
  column.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => (
      <StatusBadge status={getValue()} definitions={partnerStatusDefinitions} />
    ),
  }),
  column.display({
    id: "action",
    header: "Action",
    cell: ({ row }) => (
      <ViewButton
        nativeButton={false}
        render={
          <Link
            href={adminRoutes.mediaPartnerDetails(row.original.partnerId)}
          />
        }
        aria-label={`View ${row.original.mediaPartner}`}
      />
    ),
  }),
])
