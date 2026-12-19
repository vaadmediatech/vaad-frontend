"use client"

import { formatNumber } from "@vaad/lib"
import { Button } from "@vaad/ui/components/button"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { createTableColumns } from "@vaad/ui/components/table-features"
import { EyeIcon } from "lucide-react"
import Link from "next/link"

import { adminRoutes } from "@/constants/navigation"
import type { Discount } from "@/features/boards/types"

const column = createTableColumns<Discount>()

export const discountColumns = column.columns([
  column.accessor("name", { header: "Discount name" }),
  column.accessor("value", {
    header: "Discount value",
    cell: ({ row }) =>
      row.original.type === "PERCENTAGE"
        ? `${formatNumber(row.original.value)}%`
        : `₦${formatNumber(row.original.value)}`,
  }),
  column.accessor("durationDays", {
    header: "Duration",
    cell: ({ row }) => `${row.original.durationDays} days`,
  }),
  column.accessor("status", {
    header: "Status",
    cell: ({ row }) => <DiscountStatusBadge status={row.original.status} />,
  }),
  column.display({
    id: "action",
    header: "Action",
    cell: ({ row }) => (
      <Button
        variant="ghost"
        size="icon-sm"
        nativeButton={false}
        render={<Link href={adminRoutes.discountDetails(row.original._id)} />}
        aria-label={`View ${row.original.name}`}
      >
        <EyeIcon />
      </Button>
    ),
  }),
])

export function DiscountStatusBadge({ status }: { status: string }) {
  return (
    <StatusBadge
      status={status}
      definitions={{
        ACTIVE: { label: "Active", tone: "success" },
        INACTIVE: { label: "Inactive", tone: "warning" },
        EXPIRED: { label: "Expired", tone: "danger" },
      }}
    />
  )
}
