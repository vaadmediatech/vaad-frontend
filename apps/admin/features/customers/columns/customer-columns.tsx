"use client"

import { formatDate } from "@vaad/lib"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { createTableColumns } from "@vaad/ui/components/table-features"
import { ViewButton } from "@vaad/ui/components/view-button"
import Link from "next/link"

import { adminRoutes } from "@/constants/navigation"

import { customerStatusDefinitions } from "../constants/status"
import type { CustomerRow } from "../types"

const column = createTableColumns<CustomerRow>()
export const customerColumns = column.columns([
  column.accessor("name", {
    header: "Customer name",
    cell: ({ getValue }) => getValue() || "—",
  }),
  column.accessor("email", { header: "Email address" }),
  column.accessor("phoneNumber", {
    header: "Phone number",
    cell: ({ getValue }) => getValue() || "—",
  }),
  column.accessor("totalBookings", { header: "Total bookings" }),
  column.accessor("dateJoined", {
    header: "Date joined",
    cell: ({ getValue }) => formatDate(getValue()),
  }),
  column.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => (
      <StatusBadge
        status={getValue()}
        definitions={customerStatusDefinitions}
      />
    ),
  }),
  column.display({
    id: "action",
    header: "Action",
    cell: ({ row }) => (
      <ViewButton
        nativeButton={false}
        render={
          <Link href={adminRoutes.customerDetails(row.original.customerId)} />
        }
        aria-label={`View customer ${row.original.name || row.original.email}`}
      />
    ),
  }),
])
