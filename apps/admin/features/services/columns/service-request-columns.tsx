"use client"

import { formatDate } from "@vaad/lib"
import { Button } from "@vaad/ui/components/button"
import {
  StatusBadge,
  type StatusDefinition,
} from "@vaad/ui/components/status-badge"
import { createTableColumns } from "@vaad/ui/components/table-features"
import { EyeIcon } from "lucide-react"
import Link from "next/link"

import { adminRoutes } from "@/constants/navigation"

import type { ServiceRequest } from "../types"

const column = createTableColumns<ServiceRequest>()

const serviceTypeDefinitions: Record<
  ServiceRequest["serviceType"],
  StatusDefinition
> = {
  Print: { label: "Print", tone: "success" },
  Radio: { label: "Radio", tone: "danger" },
  Television: { label: "Television", tone: "warning-soft" },
  "ARCON vetting": { label: "ARCON vetting", tone: "info" },
  "Digital Marketing": { label: "Digital Marketing", tone: "info" },
}

export const serviceRequestColumns = column.columns([
  column.accessor("name", { header: "Name" }),
  column.accessor("email", { header: "Email address" }),
  column.accessor("date", {
    header: "Date",
    cell: ({ getValue }) => formatDate(getValue()),
  }),
  column.accessor("serviceType", {
    header: "Service type",
    cell: ({ getValue }) => (
      <StatusBadge
        status={getValue()}
        definitions={serviceTypeDefinitions}
        size="sm"
      />
    ),
  }),
  column.display({
    id: "action",
    header: "Action",
    cell: ({ row }) => (
      <Button
        nativeButton={false}
        variant="ghost"
        size="icon-sm"
        aria-label={`View ${row.original.name}'s ${row.original.serviceType} request`}
        render={
          <Link href={adminRoutes.serviceRequestDetails(row.original.id)} />
        }
      >
        <EyeIcon />
      </Button>
    ),
  }),
])
