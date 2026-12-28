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

import type { ServiceRequestRow } from "../types"

const column = createTableColumns<ServiceRequestRow>()

const serviceTypeDefinitions: Record<
  ServiceRequestRow["serviceType"],
  StatusDefinition
> = {
  PRINT: { label: "Print", tone: "success" },
  RADIO: { label: "Radio", tone: "danger" },
  TELEVISION: { label: "Television", tone: "warning-soft" },
  ARCON_VETTING: { label: "ARCON vetting", tone: "info" },
  DIGITAL_MARKETING: { label: "Digital Marketing", tone: "info" },
}

export const serviceRequestColumns = column.columns([
  column.accessor("name", { header: "Name" }),
  column.accessor("email", { header: "Email address" }),
  column.accessor("date", {
    header: "Date",
    cell: ({ getValue }) => formatDate(getValue()),
  }),
  column.accessor("serviceTypeLabel", {
    header: "Service type",
    cell: ({ row }) => (
      <StatusBadge
        status={row.original.serviceType}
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
        aria-label={`View ${row.original.name}'s ${row.original.serviceTypeLabel} request`}
        render={
          <Link
            href={adminRoutes.serviceRequestDetails(
              row.original.serviceRequestId
            )}
          />
        }
      >
        <EyeIcon />
      </Button>
    ),
  }),
])
